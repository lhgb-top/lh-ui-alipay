/**
 * lh-tooltip 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tooltip props 对齐：visible / content / placement /
 * effect / maxWidth / disabled；事件 visible-change / close。share 的
 * getPopperClassNames（浮层类名：effect + 方位修饰）、getPopperStyle（maxWidth）、
 * getDefaultDelay（显隐延迟）是真源。
 *
 * 【平台差异登记】
 * - 浮层定位为 SelectorQuery 测量 + share popper 纯数学（computePosition）：
 *   visible=true 时由 ts 层量触发器 rect（boundingClientRect 视口相对）与
 *   my.getSystemInfoSync() 视口尺寸，喂 resolveTooltipPosition 算出
 *   position:fixed + left/top 内联样式（覆盖预设 class 的 top/left，class 保留
 *   flip 后方位修饰）；测量失败（res 为空 / rect 非有限 / getSystemInfoSync
 *   异常）时回退纯 CSS 预设类（fixed + placement 枚举映射到预设类），降级路径
 *   见 ts 层头注释。测量在 observer 内发起、exec 回调异步于渲染 flush 之后，
 *   浮层节点可测性以支付宝开发者工具实测为准（R3 风险登记同源）。
 * - 触发无 hover 鼠标语义（plus 的 trigger=hover 端上不可用），统一为 onTap
 *   受控切换：组件本身不持有 visible，点按触发器发 visible-change 由外层控制。
 * - share 的 showDelay / hideDelay 延迟语义（getDefaultDelay 保留接口与契约
 *   计算）端上简化为立即显示/隐藏——无 enter/leave 进出语义，延迟无意义。
 * - effect dark/light 由 share 类名承载，样式真源在 share styles。
 */
import {
  getPopperStyle,
  getPopperClassNames,
  getTooltipPopperAria,
  getTooltipTriggerAria,
} from '@lh-ui/share/lib/core/tooltip/logic'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhDOMRectLike, LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import type {
  LhTooltipEffectCore,
  LhTooltipPlacementCore,
  LhTooltipTriggerCore,
} from '@lh-ui/share/lib/core/tooltip/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 文字提示浮层节点 id（AXML 静态 id，兼作触发器 aria-describedby 关联键） */
const TOOLTIP_POPPER_ID = 'lh-tooltip-popper'

/**
 * 触发器的 aria 属性（share getTooltipTriggerAria 真源，端侧展平）：
 * aria-describedby 把浮层文案挂到触发元素上，读屏软件播报触发器时
 * 一并读出提示内容。
 *
 * 【登记】浮层为 a:if 按需渲染，仅在 visible 时输出 aria-describedby，
 * 避免引用不存在的元素（share 真源在 visible=false 时由 UI 层不绑定）。
 */
export interface LhTooltipTriggerAria {
  describedby: string
}

export function getTooltipTriggerAriaFields(props: LhTooltipProps): LhTooltipTriggerAria {
  const attrs = getTooltipTriggerAria(props.visible ? TOOLTIP_POPPER_ID : undefined)
  return { describedby: String(attrs['aria-describedby'] ?? '') }
}

/** 浮层的 aria（share getTooltipPopperAria 真源）：role=tooltip */
export function getTooltipPopperRole(): string {
  return String(getTooltipPopperAria(TOOLTIP_POPPER_ID).role ?? '')
}

/** 文字提示组件的属性 */
export interface LhTooltipProps {
  /** 是否显示（受控） */
  visible: boolean
  /** 提示文案 */
  content: string
  /** 弹层位置（纯 CSS 预设映射） */
  placement: LhTooltipPlacementCore
  /** 触发方式（端上无 hover 语义，统一 onTap） */
  trigger: LhTooltipTriggerCore
  /** 主题（dark / light） */
  effect: LhTooltipEffectCore
  /** 最大宽度（内容自动换行，数字为 px） */
  maxWidth: string | number | undefined
  /** 显示延迟(ms)（端上简化为立即，保留契约） */
  showDelay: number | undefined
  /** 隐藏延迟(ms)（端上简化为立即，保留契约） */
  hideDelay: number | undefined
  /** 是否禁用 */
  disabled: boolean
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus / uniapp 常量对齐 */
export const LH_TOOLTIP_DEFAULTS: LhTooltipProps = {
  visible: false,
  content: '',
  placement: 'top',
  trigger: 'click',
  effect: 'dark',
  maxWidth: undefined,
  showDelay: undefined,
  hideDelay: undefined,
  disabled: false,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhTooltipProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 浮层 class 列表（share getPopperClassNames 真源：effect + 方位修饰） */
export function getTooltipClasses(props: LhTooltipProps): string[] {
  return getPopperClassNames({ effect: props.effect, placement: props.placement })
}

/** 浮层内联样式（share getPopperStyle：maxWidth；附 z-index） */
export function getTooltipStyleText(props: LhTooltipProps): string {
  const style = getPopperStyle({ maxWidth: props.maxWidth })
  style.zIndex = String(resolveZIndex(props))
  return styleToString(style)
}

/** 受控切换的目标 visible（禁用时不响应） */
export function getNextTooltipVisible(props: LhTooltipProps): boolean | undefined {
  if (props.disabled) return undefined
  return !props.visible
}

/**
 * 定位测量输入（ts 层 createSelectorQuery + my.getSystemInfoSync 产出的纯数据）
 */
export interface LhTooltipMeasureInput {
  /** 触发器 rect（SelectorQuery boundingClientRect，视口相对，与 fixed 坐标系一致） */
  triggerRect: LhDOMRectLike
  /** 浮层 rect（复测阶段量得；首次测量浮层尚未渲染时可缺省，按 0 尺寸估计） */
  popperRect?: LhDOMRectLike
  /** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight，非 getWindowViewport()） */
  viewport: { width: number; height: number }
}

/** 定位计算输出（可直接喂 setData） */
export interface LhTooltipPositionResult {
  /** 内联样式串：现有 maxWidth + z-index 兜底 + position:fixed + left/top + 箭头偏移变量 */
  style: string
  /** flip 后实际生效的方位（覆盖预设类名方位修饰） */
  placement: LhPlacement
}

/** 测量值是否完整可用（触发器必须有非零尺寸） */
function isValidTriggerRect(rect: LhDOMRectLike): boolean {
  return (
    Number.isFinite(rect.left) &&
    Number.isFinite(rect.top) &&
    Number.isFinite(rect.width) &&
    Number.isFinite(rect.height) &&
    rect.width > 0 &&
    rect.height > 0
  )
}

function isValidViewport(viewport: { width: number; height: number }): boolean {
  return Number.isFinite(viewport.width) && Number.isFinite(viewport.height) && viewport.width > 0 && viewport.height > 0
}

/**
 * 浮层精确定位包装（与 resolvePopoverPosition 同款链路）：ts 层量得触发器
 * rect + 视口后调本函数，内部调 share computePosition 纯数学算 left/top。
 *
 * - 浮层 rect 缺省（首次测量、浮层未渲染）时按 0 尺寸估计：主轴贴边距离正确，
 *   交叉轴自触发器中心起算，待复测阶段（浮层已渲染）补正。
 * - 输出继承 getTooltipStyleText 的全部内容（maxWidth + z-index 兜底），追加
 *   position:fixed / left / top / --lh-arrow-offset（share styles 箭头消费）。
 * - 测量值不完整（非有限 rect、零尺寸视口）时返回 undefined，由 ts 层回退
 *   现有 CSS 预设类定位。
 */
export function resolveTooltipPosition(
  props: LhTooltipProps,
  input: LhTooltipMeasureInput,
): LhTooltipPositionResult | undefined {
  if (!isValidTriggerRect(input.triggerRect) || !isValidViewport(input.viewport)) return undefined
  const popper: LhDOMRectLike = input.popperRect
    ? {
        top: input.popperRect.top,
        left: input.popperRect.left,
        width: input.popperRect.width,
        height: input.popperRect.height,
        right: Number.isFinite(input.popperRect.right)
          ? input.popperRect.right
          : input.popperRect.left + input.popperRect.width,
        bottom: Number.isFinite(input.popperRect.bottom)
          ? input.popperRect.bottom
          : input.popperRect.top + input.popperRect.height,
      }
    : { top: 0, left: 0, width: 0, height: 0, right: 0, bottom: 0 }
  const viewport: LhDOMRectLike = {
    top: 0,
    left: 0,
    width: input.viewport.width,
    height: input.viewport.height,
    right: input.viewport.width,
    bottom: input.viewport.height,
  }
  const pos = computePosition(input.triggerRect, popper, viewport, { placement: props.placement })
  if (!Number.isFinite(pos.left) || !Number.isFinite(pos.top)) return undefined
  const style = getPopperStyle({ maxWidth: props.maxWidth })
  style.zIndex = String(resolveZIndex(props))
  style.position = 'fixed'
  style.left = `${Math.round(pos.left)}px`
  style.top = `${Math.round(pos.top)}px`
  if (Number.isFinite(pos.arrowOffset)) style['--lh-arrow-offset'] = `${Math.round(pos.arrowOffset)}px`
  return { style: styleToString(style), placement: pos.placement }
}

/** 指定方位下的浮层 class 列表（flip 后的实际方位覆盖 props.placement，share getPopperClassNames 真源） */
export function getTooltipClassesFor(props: LhTooltipProps, placement: LhPlacement): string[] {
  return getPopperClassNames({ effect: props.effect, placement })
}
