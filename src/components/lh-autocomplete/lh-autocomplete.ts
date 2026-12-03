/**
 * lh-autocomplete —— 支付宝小程序原生自动补全输入框
 *
 * 【契约】props 与各端对齐（端内可行子集）：model-value / options /
 * case-sensitive / trim / placeholder / disabled / open-on-focus /
 * placement；事件 change { value } / select { value, option } /
 * visible-change { visible } / focus。输入即过滤（share filterSuggestions
 * 真源）；选中回填 label，change 提交 value（share 契约）。
 *
 * 【平台差异登记】移植自 wxapp lh-autocomplete（2026-11-14），差异：
 * - 建议面板不经 lh-root-portal：与本仓 dropdown / select 等浮层先例一致，
 *   面板在组件树内以内联 fixed style 定位（配合透明遮罩拦截层外点按）。
 * - 定位为 SelectorQuery 测量 + share popper 纯数学（AGENTS 五.8 浮层
 *   口径）：面板打开时链式量触发器（#lh-autocomplete-trigger）与面板
 *   rect，喂 computePosition 算 position:fixed + left/top（内联 style）；
 *   测量失败（exec 抛错 / rect 非有限 / 视口缺失）时面板保持隐藏占位
 *   （visibility:hidden），不抛错。
 * - z-index 由 utils/overlay 的 nextLhZIndex 分配（自管显隐浮层的端内
 *   口径；wxapp 同款）。
 * - 事件命名：wxapp 的 update:model-value（连字符 + 冒号）无法在 AXML
 *   绑定（onXxx 驼峰约定），回写统一由 change 事件承载（同本仓
 *   select / slider 先例）。
 * - 键盘导航（上下高亮 / Esc / Enter 选中）不接入：MP input 无按键事件；
 *   highlight 跟随手势不接入（同 wxapp 降级登记），aria 属性按
 *   share getAutocomplete*Aria 真源落图（logic 层展平，见 buildViewState）。
 * - fetch-suggestions 函数类 prop 不接入：过滤统一走 options 静态列表
 *   + share filterSuggestions。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  filterAutocompleteSuggestions,
  getAutocompleteClasses,
  getAutocompleteOptionAriaFields,
  getAutocompleteOptionClasses,
  getAutocompletePanelRole,
  getAutocompleteTriggerAriaFields,
  getAutocompleteValue,
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  LH_AUTOCOMPLETE_DEFAULTS,
} from './logic'
import type { LhAutocompleteProps } from './logic'
import type { LhAutocompleteOption } from '@lh-ui/share/lib/core/autocomplete/types'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'
import { nextLhZIndex } from '../../utils/overlay'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触发器 / 面板节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-autocomplete-trigger'
const PANEL_SELECTOR = '#lh-autocomplete-panel'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法与内部状态） */
interface LhAutocompleteInstance extends AlipayComponentInstance {
  buildViewState(props: LhAutocompleteProps): Record<string, unknown>
  openPanel(): void
  closePanel(): void
  /** 测量触发器 / 面板 rect 后用 share popper 纯数学算定位并 setData */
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

export function createLhAutocompleteOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.modelValue },
      options: { type: Array, value: LH_AUTOCOMPLETE_DEFAULTS.options },
      'case-sensitive': { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.caseSensitive },
      trim: { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.trim },
      placeholder: { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.placeholder },
      disabled: { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.disabled },
      'open-on-focus': { type: Boolean, value: LH_AUTOCOMPLETE_DEFAULTS.openOnFocus },
      placement: { type: String, value: LH_AUTOCOMPLETE_DEFAULTS.placement },
    },

    data: {
      classes: [] as string[],
      // 输入态镜像（受控回写与非受控自驱共用）
      innerValue: '',
      suggestions: [] as Array<{
        option: LhAutocompleteOption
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
      // 无障碍（getAutocompleteTriggerAriaFields / getAutocompletePanelRole 真源）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'listbox',
      ariaControls: '',
      panelRole: 'listbox',
    },

    observers: {
      'model-value': function (this: LhAutocompleteInstance, value: unknown) {
        const next = typeof value === 'string' ? value : String(value ?? '')
        if (next !== this.data.innerValue) {
          this.setData({ innerValue: next })
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps),
          )
        }
      },
      'options, case-sensitive, trim, disabled': function (this: LhAutocompleteInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhAutocompleteInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        this.setData({ innerValue: props.modelValue })
        this.setData(this.buildViewState(props))
      },
    },

    methods: {
      buildViewState(
        this: LhAutocompleteInstance,
        props: LhAutocompleteProps,
      ): Record<string, unknown> {
        const options = (props.options ?? []) as LhAutocompleteOption[]
        const query = String(this.data.innerValue ?? '')
        const filtered = filterAutocompleteSuggestions(options, query, props)
        const triggerAria = getAutocompleteTriggerAriaFields(Boolean(this.data.innerVisible))
        return {
          classes: getAutocompleteClasses(props, Boolean(this.data.innerVisible)),
          suggestions: filtered.map((option, index) => {
            const selected = String(getAutocompleteValue(option)) === query
            const optionAria = getAutocompleteOptionAriaFields(option, selected, index)
            return {
              option,
              optionClasses: getAutocompleteOptionClasses(option, selected).join(' '),
              ariaRole: optionAria.role,
              ariaSelected: optionAria.selected,
              ariaDisabled: optionAria.disabled,
            }
          }),
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          panelRole: getAutocompletePanelRole(),
        }
      },
      onFocus(this: LhAutocompleteInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        if (props.disabled) return
        this.triggerEvent('focus', {})
        if (props.openOnFocus) this.openPanel()
      },
      onInput(this: LhAutocompleteInstance, event: { detail?: { value?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
        if (props.disabled) return
        const value = event.detail?.value ?? ''
        this.setData({ innerValue: value })
        this.setData(this.buildViewState(props))
        this.triggerEvent('change', { value })
        this.openPanel()
      },
      openPanel(this: LhAutocompleteInstance) {
        if (this.data.innerVisible) return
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
              this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps),
            )
            this.positionPanel()
          },
        )
        this.triggerEvent('visible-change', { visible: true })
      },
      closePanel(this: LhAutocompleteInstance) {
        if (!this.data.innerVisible) return
        // 面板收起后同步重算触发器 aria-expanded（data 已更新，回调内重渲染）
        this.setData({ innerVisible: false, popperStyle: getInitialPopperStyle() }, () => {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps),
          )
        })
        this.triggerEvent('visible-change', { visible: false })
      },
      /**
       * 测量触发器 / 面板 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败即静默保留初始隐藏占位（visibility:hidden 降级路径）。
       */
      positionPanel(this: LhAutocompleteInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps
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
                placement: props.placement,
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
      onMaskTap(this: LhAutocompleteInstance) {
        this.closePanel()
      },
      noop() {},
      onOptionTap(this: LhAutocompleteInstance, e: AlipayBaseEvent) {
        const raw = e.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        const suggestions = (this.data.suggestions ?? []) as Array<{
          option: LhAutocompleteOption
        }>
        const entry = suggestions[index]
        if (!entry || entry.option.disabled) return
        const value = getAutocompleteValue(entry.option)
        // share 契约：输入框回填 label，change 提交 value
        this.setData({ innerValue: entry.option.label })
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhAutocompleteProps),
        )
        this.triggerEvent('change', { value: String(value) })
        this.triggerEvent('select', { value, option: entry.option })
        this.closePanel()
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAutocompleteOptions())
}
