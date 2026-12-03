/**
 * lh-mentions —— 支付宝小程序原生 @ 提及输入框
 *
 * 【契约】props 与各端对齐（端内可行子集）：model-value / options /
 * prefix / placeholder / disabled / multiline；事件 change { value } /
 * select { option } / visible-change { visible }。输入时以文本末尾为
 * 光标位置计算提及上下文（share getMentionContext 真源），活动时展示
 * 候选面板；选中写回 `prefix + label + 空格`（share insertMention 真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-mentions（2026-11-14），差异：
 * - 建议面板不经 lh-root-portal：与本仓 dropdown / select 等浮层先例
 *   一致，面板在组件树内以内联 fixed style 定位（配合透明遮罩）。
 * - 定位为 SelectorQuery 测量 + share popper 纯数学（AGENTS 五.8 浮层
 *   口径）：面板打开时链式量输入框（#lh-mentions-trigger）与面板 rect，
 *   喂 computePosition 算 position:fixed + left/top（内联 style）；
 *   测量失败时面板保持隐藏占位（visibility:hidden），不抛错。
 * - z-index 由 utils/overlay 的 nextLhZIndex 分配（自管显隐浮层的端内
 *   口径；wxapp 同款）。
 * - 事件命名：wxapp 的 update:model-value 端上以 change 承载（连字符 +
 *   冒号无法在 AXML 绑定，同 autocomplete 登记）。
 * - 光标位置不可读取：MP input 的 onInput 不携带光标位置，一律以文本
 *   末尾作为光标（仅支持「在文本尾部 @ 触发」的形态，同 wxapp / uniapp
 *   MP 分支口径）。
 * - 键盘导航不接入（MP 无键盘事件）；aria 属性不接入（MP 无障碍通道）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  applyMention,
  buildMaskStyle,
  buildPopperStyle,
  filterMentionsOptions,
  getInitialPopperStyle,
  getMentionOptionAriaFields,
  getMentionOptionClasses,
  getMentionsClasses,
  getMentionsPanelRole,
  getMentionsTriggerAriaFields,
  getTrailingMentionContext,
  LH_MENTIONS_DEFAULTS,
} from './logic'
import type { LhMentionsProps } from './logic'
import type { LhMentionOption } from '@lh-ui/share/lib/core/mentions/types'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 输入框 / 面板节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-mentions-trigger'
const PANEL_SELECTOR = '#lh-mentions-panel'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法与内部状态） */
interface LhMentionsInstance extends AlipayComponentInstance {
  buildViewState(props: LhMentionsProps): Record<string, unknown>
  openPanel(): void
  closePanel(): void
  /** 测量输入框 / 面板 rect 后用 share popper 纯数学算定位并 setData */
  positionPanel(): void
}

/** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight） */
function getViewportSize(): { top: number; left: number; width: number; height: number; right: number; bottom: number } | undefined {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    if (!api) return undefined
    const sys = api.getSystemInfoSync()
    const width = Number(sys?.windowWidth)
    const height = Number(sys?.windowHeight)
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return undefined
    return { top: 0, left: 0, width, height, right: width, bottom: height }
  } catch {
    return undefined
  }
}

/** boundingClientRect 结果归一为 LhDOMRectLike（触发器要求非零尺寸） */
function asRect(raw: unknown, allowEmptySize: boolean): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite)) return undefined
  if (!allowEmptySize && (width <= 0 || height <= 0)) return undefined
  const right = Number(r.right)
  const bottom = Number(r.bottom)
  return {
    left,
    top,
    width,
    height,
    right: Number.isFinite(right) ? right : left + width,
    bottom: Number.isFinite(bottom) ? bottom : top + height,
  }
}

export function createLhMentionsOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_MENTIONS_DEFAULTS.modelValue },
      options: { type: Array, value: LH_MENTIONS_DEFAULTS.options },
      prefix: { type: String, value: LH_MENTIONS_DEFAULTS.prefix },
      placeholder: { type: String, value: LH_MENTIONS_DEFAULTS.placeholder },
      disabled: { type: Boolean, value: LH_MENTIONS_DEFAULTS.disabled },
      multiline: { type: Boolean, value: LH_MENTIONS_DEFAULTS.multiline },
    },

    data: {
      classes: [] as string[],
      // 文本镜像（受控回写与非受控自驱共用）
      innerValue: '',
      suggestions: [] as Array<{
        option: LhMentionOption
        optionClasses: string
        ariaRole: string
        ariaSelected: boolean
        ariaDisabled: boolean
      }>,
      innerVisible: false,
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      // 面板层级（遮罩 +1，openPanel 时分配、positionPanel 消费）
      panelZIndex: 0,
      // 无障碍（getMentionsTriggerAriaFields / getMentionsPanelRole 真源）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      panelRole: 'listbox',
    },

    observers: {
      'model-value': function (this: LhMentionsInstance, value: unknown) {
        const next = typeof value === 'string' ? value : String(value ?? '')
        if (next !== this.data.innerValue) {
          this.setData({ innerValue: next })
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
          )
        }
      },
      'options, disabled, multiline, prefix': function (this: LhMentionsInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhMentionsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        this.setData({ innerValue: props.modelValue })
        this.setData(this.buildViewState(props))
      },
    },

    methods: {
      buildViewState(
        this: LhMentionsInstance,
        props: LhMentionsProps,
      ): Record<string, unknown> {
        const text = String(this.data.innerValue ?? '')
        const context = getTrailingMentionContext(text, props.prefix)
        const options = (props.options ?? []) as LhMentionOption[]
        const filtered = context.active
          ? filterMentionsOptions(options, context.searchText)
          : []
        const triggerAria = getMentionsTriggerAriaFields(Boolean(this.data.innerVisible))
        return {
          classes: getMentionsClasses(props, Boolean(this.data.innerVisible)),
          suggestions: filtered.map((option, index) => {
            const optionAria = getMentionOptionAriaFields(option, false, index)
            return {
              option,
              optionClasses: getMentionOptionClasses(option, false).join(' '),
              ariaRole: optionAria.role,
              ariaSelected: optionAria.selected,
              ariaDisabled: optionAria.disabled,
            }
          }),
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          panelRole: getMentionsPanelRole(),
        }
      },
      onInput(this: LhMentionsInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        if (props.disabled) return
        const value = event.detail?.value ?? ''
        this.setData({ innerValue: value })
        this.triggerEvent('change', { value })
        const context = getTrailingMentionContext(value, props.prefix)
        if (context.active) this.openPanel()
        else this.setData(this.buildViewState(props))
      },
      openPanel(this: LhMentionsInstance) {
        if (this.data.innerVisible) {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
          )
          return
        }
        const zIndex = nextLhZIndex()
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            panelZIndex: zIndex + 1,
          },
          () => {
            this.setData(
              this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
            )
            this.positionPanel()
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhMentionsInstance) {
        if (!this.data.innerVisible) return
        // 面板收起后同步重算触发器 aria-expanded（data 已更新，回调内重渲染）
        this.setData({ innerVisible: false, popperStyle: getInitialPopperStyle() }, () => {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
          )
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      /**
       * 测量输入框 / 面板 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败即静默保留初始隐藏占位（visibility:hidden 降级路径）。
       */
      positionPanel(this: LhMentionsInstance) {
        const viewport = getViewportSize()
        if (!viewport) return
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        query
          .select(TRIGGER_SELECTOR)
          .boundingClientRect()
          .select(PANEL_SELECTOR)
          .boundingClientRect()
          .exec((res) => {
            try {
              const trigger = asRect(res?.[0], false)
              const panel = asRect(res?.[1], true)
              if (!trigger || !panel) return
              const position = computePosition(trigger, panel, viewport, {
                placement: 'bottom',
              })
              this.setData({
                popperStyle: buildPopperStyle(
                  position.top,
                  position.left,
                  Number(this.data.panelZIndex),
                  trigger.width,
                ),
              })
            } catch {
              // 测量 / 计算异常：面板保持隐藏占位（降级路径）
            }
          })
      },
      onMaskTap(this: LhMentionsInstance) {
        this.closePanel()
      },
      noop() {},
      onOptionTap(this: LhMentionsInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhMentionsProps
        const raw = e.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        const suggestions = (this.data.suggestions ?? []) as Array<{
          option: LhMentionOption
        }>
        const entry = suggestions[index]
        if (!entry || entry.option.disabled) return
        const text = String(this.data.innerValue ?? '')
        const context = getTrailingMentionContext(text, props.prefix)
        // share 契约：写回 label（@张三），机器标识 value 经 select 事件传出
        const next = applyMention(text, context, entry.option, props.prefix)
        this.setData({ innerValue: next })
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhMentionsProps),
        )
        this.triggerEvent('change', { value: next })
        this.triggerEvent('select', { option: entry.option })
        this.closePanel()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhMentionsOptions())
}
