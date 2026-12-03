/**
 * lh-popconfirm —— 支付宝小程序原生 Popconfirm 组件
 *
 * 【契约】props 与各端对齐：visible / type / placement / trigger / title /
 * confirmText / cancelText / confirmButtonType / disabled / showIcon /
 * popperClass / showAfter / hideAfter（延迟端上立即）；事件 confirm / cancel /
 * visible-change / close。显隐受控：组件本身不持有 visible，点按触发器 /
 * 遮罩 / 操作按钮后只发事件，由外层决定 visible。
 *
 * 【平台差异登记】
 * - 定位为 SelectorQuery 测量 + share popper 纯数学：visible 翻转 true 时
 *   链式量触发器 rect（#lh-popconfirm-trigger）与气泡 rect
 *   （#lh-popconfirm-popper），配合 my.getSystemInfoSync() 视口喂
 *   resolvePopconfirmPosition 算 position:fixed + left/top（内联 style 覆盖
 *   预设 class 的 top/left，class 保留 flip 后方位修饰）；测量失败（exec 抛错 /
 *   res 为空 / rect 非有限 / 视口缺失）时回退现有 CSS 预设类定位（logic 层头
 *   注释同款登记）。测量在 observer 内发起、exec 回调异步于渲染 flush 之后
 *   执行，浮层节点可测性以支付宝开发者工具实测为准（R3 风险登记同源）。
 * - trigger 无 hover/focus 鼠标语义，端上统一为 onTap 受控切换。
 * - 操作按钮为 view + 类名承载（lh-popconfirm__btn--confirm / --cancel），
 *   confirmButtonType 映射到 confirm 按钮的语义类（primary / default）。
 * - 确认 / 取消文案默认走 share locales 单例（logic 层 resolve* 真源）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_POPCONFIRM_DEFAULTS,
  getPopconfirmClasses,
  getPopconfirmClassesFor,
  getPopconfirmIcon,
  getPopconfirmPopperRole,
  getPopconfirmStyleText,
  getPopconfirmTriggerAriaFields,
  getNextPopconfirmVisible,
  resolveCancelText,
  resolveConfirmText,
  resolvePopconfirmPosition,
} from './logic'
import type { LhPopconfirmProps } from './logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { normalizePropsKeys } from '../../utils/props'

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。
 * 全局声明在 src/types/global.d.ts（只含 previewImage），此处按本组件所需
 * 窄化声明，模块作用域内遮蔽；vitest / node 环境无 my 全局，消费侧以
 * typeof 守卫降级。零依赖约束：不引入小程序类型包。
 */
declare const my: { getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触发器 / 气泡节点 id（createSelectorQuery 选择器，组件内作用域） */
const TRIGGER_SELECTOR = '#lh-popconfirm-trigger'
const POPPER_SELECTOR = '#lh-popconfirm-popper'

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): SelectorQueryLike }
  exec(callback: (result: unknown[]) => void): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhPopconfirmInstance extends AlipayComponentInstance {
  buildViewState(props: LhPopconfirmProps): Record<string, unknown>
  /** 测量触发器 / 气泡 rect 后用 share popper 纯数学算定位并 setData */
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

/** 气泡 rect 归一（允许缺省 / 非有限字段兜底，尺寸 0 也接受——待复测补正） */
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

export function createLhPopconfirmOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      visible: { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.visible },
      type: { type: String, value: LH_POPCONFIRM_DEFAULTS.type },
      placement: { type: String, value: LH_POPCONFIRM_DEFAULTS.placement },
      trigger: { type: String, value: LH_POPCONFIRM_DEFAULTS.trigger },
      title: { type: String, value: LH_POPCONFIRM_DEFAULTS.title },
      'confirm-text': { type: String, value: LH_POPCONFIRM_DEFAULTS.confirmText },
      'cancel-text': { type: String, value: LH_POPCONFIRM_DEFAULTS.cancelText },
      'confirm-button-type': { type: String, value: LH_POPCONFIRM_DEFAULTS.confirmButtonType },
      disabled: { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.disabled },
      'show-icon': { type: Boolean, value: LH_POPCONFIRM_DEFAULTS.showIcon },
      'popper-class': { type: String, value: LH_POPCONFIRM_DEFAULTS.popperClass },
      'show-after': { type: null, value: LH_POPCONFIRM_DEFAULTS.showAfter },
      'hide-after': { type: null, value: LH_POPCONFIRM_DEFAULTS.hideAfter },
      'z-index': { type: null, value: LH_POPCONFIRM_DEFAULTS.zIndex },
    },

    data: {
      popperClasses: [] as string[],
      popperStyle: '',
      iconName: '',
      confirmText: '',
      cancelText: '',
      // 无障碍（getPopconfirmTriggerAriaFields / getPopconfirmPopperRole 真源）
      ariaExpanded: false,
      ariaHaspopup: 'true',
      ariaControls: '',
      ariaDisabled: false,
      popperRole: 'alertdialog',
    },

    observers: {
      'visible, type, placement, trigger, title, confirm-text, cancel-text, confirm-button-type, disabled, show-icon, popper-class, show-after, hide-after, z-index':
        function (this: LhPopconfirmInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps
          this.setData(this.buildViewState(props))
          if (props.visible) this.measureAndPosition()
        },
    },

    lifetimes: {
      attached(this: LhPopconfirmInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps))
      },
    },

    methods: {
      buildViewState(props: LhPopconfirmProps) {
        const triggerAria = getPopconfirmTriggerAriaFields(props)
        return {
          popperClasses: getPopconfirmClasses(props),
          popperStyle: getPopconfirmStyleText(props),
          iconName: getPopconfirmIcon(props),
          confirmText: resolveConfirmText(props),
          cancelText: resolveCancelText(props),
          ariaExpanded: triggerAria.expanded,
          ariaHaspopup: triggerAria.haspopup,
          ariaControls: triggerAria.controls,
          ariaDisabled: triggerAria.disabled,
          popperRole: getPopconfirmPopperRole(),
        }
      },
      /**
       * 测量触发器 / 气泡 rect，share popper 纯数学算定位（头注释登记链路）。
       * 任一环节失败（视口缺失、query 不可用、rect 非有限、resolve 返回
       * undefined）即静默保留 buildViewState 的 CSS 预设定位（降级路径）。
       * 测量在 observer 内发起，exec 回调异步于渲染 flush 之后——首次打开气泡
       * 可能尚未渲染（popperRect 缺省按 0 尺寸估计），复测补正以实测为准。
       */
      measureAndPosition(this: LhPopconfirmInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps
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
              const result = resolvePopconfirmPosition(props, {
                triggerRect,
                popperRect: asPopperRect(res?.[1]),
                viewport,
              })
              if (!result) return
              this.setData({
                popperStyle: result.style,
                popperClasses: getPopconfirmClassesFor(props, result.placement),
              })
            } catch {
              // 测量 / 计算异常：保留 CSS 预设定位（降级路径）
            }
          })
      },
      onTriggerTap(this: LhPopconfirmInstance) {
        const next = getNextPopconfirmVisible(normalizePropsKeys(this.properties) as unknown as LhPopconfirmProps)
        if (next === undefined) return
        this.triggerEvent('visible-change', { visible: next })
      },
      onConfirm(this: LhPopconfirmInstance) {
        this.triggerEvent('confirm', {})
        this.triggerEvent('visible-change', { visible: false })
        this.triggerEvent('close', { reason: 'confirm' })
      },
      onCancel(this: LhPopconfirmInstance) {
        this.triggerEvent('cancel', {})
        this.triggerEvent('visible-change', { visible: false })
        this.triggerEvent('close', { reason: 'cancel' })
      },
      onMaskTap(this: LhPopconfirmInstance) {
        this.triggerEvent('close', {})
        this.triggerEvent('visible-change', { visible: false })
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPopconfirmOptions())
}
