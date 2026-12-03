/**
 * lh-tree-select —— 支付宝小程序原树选择器
 *
 * 【契约】props 与各端对齐：data / model-value / multiple / disabled /
 * placeholder；事件 change { value }。触发器（回显 / 占位 / 箭头）+
 * 内嵌 lh-tree 面板；树形渲染 / 勾选级联全部由 lh-tree 消费 core/tree
 * 纯函数，本组件零拷贝（share 的 findTreeNode 是回显的唯一真源）。
 *
 * 【平台差异登记】移植自 wxapp lh-tree-select（2026-11-14），差异：
 * - 面板不经 lh-root-portal：与本仓 dropdown / select 等浮层先例一致，
 *   面板在组件树内以内联 fixed style 定位（配合透明遮罩拦截层外点按）；
 *   内嵌 lh-tree 经 json usingComponents 相对路径组合（AGENTS 五的
 *   组合例外形态，同 lh-popconfirm 内嵌 lh-button 先例）。
 * - 定位为 SelectorQuery 测量 + share popper 纯数学（AGENTS 五.8 浮层
 *   口径）：面板打开时链式量触发器（#lh-tree-select-trigger）与面板
 *   rect，喂 computePosition 算 position:fixed + left/top（内联 style，
 *   宽度跟随触发器）；测量失败时面板保持隐藏占位，不抛错。
 * - z-index 由 utils/overlay 的 nextLhZIndex 分配（自管显隐浮层的端内
 *   口径；wxapp 同款）。
 * - 事件命名：wxapp 的 update:model-value 端上以 change 承载（连字符 +
 *   冒号无法在 AXML 绑定，同 autocomplete 登记）。
 * - 面板 a:if 控制：每次打开内嵌 lh-tree 重新挂载，以当前值作为
 *   default-*-keys 初值（端内树为非受控态，open 重建即回显口径）。
 * - 滚动容器 max-height:300px 为端内结构性内联样式（share styles 无
 *   __tree 类，wxapp 为构建期补丁；本仓按 AGENTS 用内联 style）。
 * - 占位文案默认固定中文（同 select / pagination 口径）。
 * - 多选时 modelValue 含级联产生的父级键，label 一并回显（同 wxapp）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getSelectedKeys,
  getTreeSelectDisplayText,
  getTreeSelectPlaceholder,
  getTreeSelectTriggerAriaFields,
  LH_TREE_SELECT_DEFAULTS,
} from './logic'
import type { LhTreeNode, LhTreeSelectProps } from './logic'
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
const TRIGGER_SELECTOR = '#lh-tree-select-trigger'
const PANEL_SELECTOR = '#lh-tree-select-panel'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法与内部状态） */
interface LhTreeSelectInstance extends AlipayComponentInstance {
  buildViewState(props: LhTreeSelectProps): Record<string, unknown>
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

export function createLhTreeSelectOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      data: { type: Array, value: LH_TREE_SELECT_DEFAULTS.data },
      // 混合类型（string | string[] | null）用 type: null（同 lh-dropdown 的 z-index 先例）
      'model-value': { type: null, value: LH_TREE_SELECT_DEFAULTS.modelValue },
      multiple: { type: Boolean, value: LH_TREE_SELECT_DEFAULTS.multiple },
      disabled: { type: Boolean, value: LH_TREE_SELECT_DEFAULTS.disabled },
      placeholder: { type: String, value: LH_TREE_SELECT_DEFAULTS.placeholder },
    },

    data: {
      displayText: '',
      displayPlaceholder: '',
      innerVisible: false,
      selectedKeys: [] as string[],
      popperStyle: getInitialPopperStyle(),
      maskStyle: '',
      // 面板层级（遮罩 +1，openPanel 时分配、positionPanel 消费）
      panelZIndex: 0,
      // 无障碍（getTreeSelectTriggerAriaFields 端侧轻量纯函数）
      ariaRole: 'combobox',
      ariaExpanded: false,
      ariaHaspopup: 'tree',
      ariaDisabled: false,
      ariaControls: '',
    },

    observers: {
      'data, model-value, multiple, disabled, placeholder': function (
        this: LhTreeSelectInstance,
      ) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps),
        )
      },
    },

    lifetimes: {
      attached(this: LhTreeSelectInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps),
        )
      },
    },

    methods: {
      buildViewState(
        this: LhTreeSelectInstance,
        props: LhTreeSelectProps,
      ): Record<string, unknown> {
        const keys = getSelectedKeys(props.modelValue)
        const triggerAria = getTreeSelectTriggerAriaFields(props, Boolean(this.data.innerVisible))
        return {
          displayText: getTreeSelectDisplayText(
            (props.data ?? []) as LhTreeNode[],
            props.modelValue,
          ),
          displayPlaceholder: getTreeSelectPlaceholder(props),
          selectedKeys: keys,
          ariaRole: triggerAria.role,
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaDisabled: triggerAria.disabled,
          ariaControls: triggerAria.controls,
        }
      },
      onTriggerTap(this: LhTreeSelectInstance) {
        if (this.data.innerVisible) this.closePanel()
        else this.openPanel()
      },
      openPanel(this: LhTreeSelectInstance) {
        if (this.data.innerVisible) return
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (props.disabled) return
        const zIndex = nextLhZIndex()
        this.setData(
          {
            innerVisible: true,
            popperStyle: getInitialPopperStyle(),
            maskStyle: buildMaskStyle(zIndex),
            panelZIndex: zIndex + 1,
          },
          () => {
            // aria-expanded 随 innerVisible 同步（回调内 data 已更新）
            this.setData(this.buildViewState(props))
            this.positionPanel()
          },
        )
      },
      closePanel(this: LhTreeSelectInstance) {
        if (!this.data.innerVisible) return
        // 面板收起后同步重算触发器 aria-expanded
        this.setData({ innerVisible: false, popperStyle: getInitialPopperStyle() }, () => {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps),
          )
        })
      },
      /**
       * 测量触发器 / 面板 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败即静默保留初始隐藏占位（visibility:hidden 降级路径）。
       */
      positionPanel(this: LhTreeSelectInstance) {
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
                  trigger.width,
                  Number(this.data.panelZIndex),
                ),
              })
            } catch {
              // 测量 / 计算异常：面板保持隐藏占位（降级路径）
            }
          })
      },
      onMaskTap(this: LhTreeSelectInstance) {
        this.closePanel()
      },
      noop() {},
      /** 树选中事件：单选消费（点节点即替换选中并关闭） */
      onTreeSelect(this: LhTreeSelectInstance, event: { detail?: { key?: string } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (props.multiple) return
        const key = event.detail?.key
        const value = key ?? ''
        this.triggerEvent('change', { value })
        this.setData(
          this.buildViewState({ ...props, modelValue: value }),
        )
        this.closePanel()
      },
      /** 树勾选事件：多选消费（值为勾选键数组） */
      onTreeCheck(this: LhTreeSelectInstance, event: { detail?: { checkedKeys?: string[] } }) {
        const props = normalizePropsKeys(this.properties) as unknown as LhTreeSelectProps
        if (!props.multiple) return
        const value = event.detail?.checkedKeys ?? []
        this.triggerEvent('change', { value })
        this.setData(
          this.buildViewState({ ...props, modelValue: value }),
        )
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhTreeSelectOptions())
}
