/**
 * lh-popover —— 支付宝小程序原生 Popover 组件
 *
 * 【契约】props 与各端对齐：visible / placement / trigger / title / width /
 * disabled / arrow / popperClass / showAfter / hideAfter（延迟端上立即）；
 * 事件 visible-change / close。显隐受控：组件本身不持有 visible，
 * 点按触发器 / 遮罩后只发事件，由外层决定 visible。
 *
 * 【平台差异登记】
 * - 定位为 SelectorQuery 测量 + share popper 纯数学：visible 翻转 true 时
 *   链式量触发器 rect（#lh-popover-trigger）与浮层 rect（#lh-popover-popper），
 *   配合 my.getSystemInfoSync() 视口喂 resolvePopoverPosition 算 position:fixed
 *   + left/top（内联 style 覆盖预设 class 的 top/left，class 保留 flip 后方位
 *   修饰驱动箭头朝向）；测量失败（exec 抛错 / res 为空 / rect 非有限 /
 *   视口缺失）时回退现有 CSS 预设类定位（logic 层头注释同款登记）。
 *   测量在 observer 内发起、exec 回调异步于渲染 flush 之后执行，浮层节点
 *   可测性以支付宝开发者工具实测为准（R3 风险登记同源）。
 * - trigger 无 hover/focus 鼠标语义，端上统一为 onTap 受控切换。
 * - showAfter/hideAfter 声明但端上立即显示/隐藏（logic 层头注释登记）。
 * - 浮层展开时渲染透明遮罩拦截层外点按（发 close + visible-change false）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_POPOVER_DEFAULTS,
  getNextPopoverVisible,
  getPopoverClasses,
  getPopoverClassesFor,
  getPopoverPopperAriaFields,
  getPopoverStyleText,
  getPopoverTriggerAriaFields,
  resolvePopoverPosition,
} from './logic'
import type { LhPopoverProps } from './logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。
 * 全局声明在 src/types/global.d.ts（只含 previewImage），此处按本组件所需
 * 窄化声明，模块作用域内遮蔽；vitest / node 环境无 my 全局，消费侧以
 * typeof 守卫降级。零依赖约束：不引入小程序类型包。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触发器 / 浮层节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-popover-trigger'
const POPPER_SELECTOR = '#lh-popover-popper'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhPopoverInstance extends AlipayComponentInstance {
  buildViewState(props: LhPopoverProps): Record<string, unknown>
  /** 测量触发器 / 浮层 rect 后用 share popper 纯数学算定位并 setData */
  measureAndPosition(): void
}

/** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight） */
function getViewportSize(): { width: number; height: number } | undefined {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    if (!api) return undefined
    const sys = api.getSystemInfoSync()
    const width = Number(sys?.windowWidth)
    const height = Number(sys?.windowHeight)
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return undefined
    return { width, height }
  } catch {
    return undefined
  }
}

/** boundingClientRect 结果归一为 LhDOMRectLike（非有限或零尺寸触发器视为测量失败） */
function asTriggerRect(raw: unknown): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite) || width <= 0 || height <= 0) return undefined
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

/** 浮层 rect 归一（允许缺省 / 非有限字段兜底，尺寸 0 也接受——待复测补正） */
function asPopperRect(raw: unknown): LhDOMRectLike | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const r = raw as Record<string, unknown>
  const left = Number(r.left)
  const top = Number(r.top)
  const width = Number(r.width)
  const height = Number(r.height)
  if (![left, top, width, height].every(Number.isFinite)) return undefined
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

export function createLhPopoverOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_POPOVER_DEFAULTS.visible },
      placement: { type: String, value: LH_POPOVER_DEFAULTS.placement },
      trigger: { type: String, value: LH_POPOVER_DEFAULTS.trigger },
      title: { type: String, value: LH_POPOVER_DEFAULTS.title },
      width: { type: null, value: LH_POPOVER_DEFAULTS.width },
      disabled: { type: Boolean, value: LH_POPOVER_DEFAULTS.disabled },
      arrow: { type: Boolean, value: LH_POPOVER_DEFAULTS.arrow },
      'popper-class': { type: String, value: LH_POPOVER_DEFAULTS.popperClass },
      'show-after': { type: null, value: LH_POPOVER_DEFAULTS.showAfter },
      'hide-after': { type: null, value: LH_POPOVER_DEFAULTS.hideAfter },
      'z-index': { type: null, value: LH_POPOVER_DEFAULTS.zIndex },
    },

    data: {
      popperClasses: [] as string[],
      popperStyle: '',
      // 无障碍（getPopoverTriggerAriaFields / getPopoverPopperAriaFields 真源）
      ariaExpanded: false,
      ariaHaspopup: 'true',
      ariaControls: '',
      ariaDisabled: false,
      popperRole: 'dialog',
      ariaLabel: '',
    },

    observers: {
      'visible, placement, trigger, title, width, disabled, arrow, popper-class, show-after, hide-after, z-index':
        function (this: LhPopoverInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhPopoverProps
          this.setData(this.buildViewState(props))
          if (props.visible) this.measureAndPosition()
        },
    },

    lifetimes: {
      attached(this: LhPopoverInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhPopoverProps))
      },
    },

    methods: {
      buildViewState(props: LhPopoverProps) {
        const triggerAria = getPopoverTriggerAriaFields(props)
        const popperAria = getPopoverPopperAriaFields(props)
        return {
          popperClasses: getPopoverClasses(props),
          popperStyle: getPopoverStyleText(props),
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          popperRole: popperAria.role,
          ariaLabel: popperAria.label,
        }
      },
      /**
       * 测量触发器 / 浮层 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败（视口缺失、query 不可用、rect 非有限、resolve 返回
       * undefined）即静默保留 buildViewState 的 CSS 预设定位（降级路径）。
       * 测量在 observer 内发起，exec 回调异步于渲染 flush 之后——首次打开浮层
       * 可能尚未渲染（popperRect 缺省按 0 尺寸估计），复测补正以实测为准。
       */
      measureAndPosition(this: LhPopoverInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopoverProps
        const viewport = getViewportSize()
        if (!viewport) return
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        query
          .select(TRIGGER_SELECTOR)
          .boundingClientRect()
          .select(POPPER_SELECTOR)
          .boundingClientRect()
          .exec((res) => {
            try {
              const triggerRect = asTriggerRect(res?.[0])
              if (!triggerRect) return
              const result = resolvePopoverPosition(props, {
                triggerRect,
                popperRect: asPopperRect(res?.[1]),
                viewport,
              })
              if (!result) return
              this.setData({
                popperStyle: result.style,
                popperClasses: getPopoverClassesFor(props, result.placement),
              })
            } catch {
              // 测量 / 计算异常：保留 CSS 预设定位（降级路径）
            }
          })
      },
      onTriggerTap(this: LhPopoverInstance) {
        const next = getNextPopoverVisible(normalizePropsKeys(this.properties) as unknown as LhPopoverProps)
        if (next === undefined) return
        this.triggerEvent('visible-change', { visible: next })
      },
      onMaskTap(this: LhPopoverInstance) {
        this.triggerEvent('close', {})
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPopoverOptions())
}
