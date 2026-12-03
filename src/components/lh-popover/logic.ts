/**
 * lh-popover 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Popover props 对齐：visible / placement /
 * trigger / title / width / disabled / arrow / popperClass / showAfter /
 * hideAfter；事件 visible-change / close。share 的 getPopoverClass（浮层类名，
 * 含方位与箭头修饰）、getPopoverWidthStyle（宽度）、getDefaultDelay（显隐延迟）
 * 是真源。
 *
 * 【平台差异登记】
 * - 浮层定位为 SelectorQuery 测量 + share popper 纯数学（computePosition）：
 *   visible=true 时由 ts 层量触发器 rect（boundingClientRect 视口相对）与
 *   my.getSystemInfoSync() 视口尺寸，喂 resolvePopoverPosition 算出
 *   position:fixed + left/top 内联样式（覆盖预设 class 的 top/left）；
 *   测量失败（res 为空 / rect 非有限 / getSystemInfoSync 异常）时回退纯
 *   CSS 预设类（fixed + placement 枚举映射到预设类），降级路径见 ts 层头注释。
 * - 触发无 hover / focus 鼠标语义，统一为 onTap 受控切换：组件本身不持有
 *   visible，点按触发器发 visible-change 事件由外层控制。
 * - share 的 showAfter / hideAfter 延迟语义（ getDefaultDelay 保留接口与
 *   契约计算）端上简化为立即显示/隐藏——无 enter/leave 进出语义，延迟无意义。
 * - canCloseOnEscape：小程序无 ESC 键，声明但端上忽略。
 */
import {
  getPopoverClass,
  getPopoverPopperAria,
  getPopoverTriggerAria,
  getPopoverWidthStyle,
} from '@lh-ui/share/lib/core/popover/logic'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhDOMRectLike, LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPopoverState, LhPopoverTrigger } from '@lh-ui/share/lib/core/popover/types'

/** 方位（share 以 LhPlacement 导出，端侧按组件前缀别名消费） */
export type LhPopoverPlacement = LhPlacement
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 气泡浮层节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const POPOVER_POPPER_ID = 'lh-popover-popper'

/**
 * 触发器的 aria 属性（share getPopoverTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=true + aria-controls 指向浮层；
 * 禁用时附 aria-disabled。
 */
export interface LhPopoverTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getPopoverTriggerAriaFields(props: LhPopoverProps): LhPopoverTriggerAria {
  const attrs = getPopoverTriggerAria(props.visible, POPOVER_POPPER_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/**
 * 气泡浮层的 aria（share getPopoverPopperAria 真源，端侧展平）：
 * role=dialog（读屏软件识别为弹出层）。
 *
 * 【登记】share 的 aria-labelledby 需引用标题元素 id，AXML 标题节点
 * 按需渲染（a:if）无法保证引用恒在，端上改以 aria-label 携带标题文案
 * （空标题输出空串，空值落图限制同其他组件登记）。
 */
export interface LhPopoverPopperAria {
  role: string
  label: string
}

export function getPopoverPopperAriaFields(props: LhPopoverProps): LhPopoverPopperAria {
  const attrs = getPopoverPopperAria(POPOVER_POPPER_ID)
  return {
    role: String(attrs.role ?? ''),
    label: props.title || '',
  }
}

/** 气泡组件的属性 */
export interface LhPopoverProps {
  /** 是否显示（受控） */
  visible: boolean
  /** 展示位置（纯 CSS 预设映射） */
  placement: LhPopoverPlacement
  /** 触发方式（端上无 hover/focus 语义，统一 onTap） */
  trigger: LhPopoverTrigger
  /** 标题 */
  title: string
  /** 弹出层宽度（数字为 px） */
  width: string | number | undefined
  /** 是否禁用 */
  disabled: boolean
  /** 是否显示箭头 */
  arrow: boolean
  /** 弹出层自定义类名 */
  popperClass: string
  /** 延迟显示时间(ms)（端上简化为立即，保留契约） */
  showAfter: number | undefined
  /** 延迟隐藏时间(ms)（端上简化为立即，保留契约） */
  hideAfter: number | undefined
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus / share 常量对齐 */
export const LH_POPOVER_DEFAULTS: LhPopoverProps = {
  visible: false,
  placement: 'top',
  trigger: 'click',
  title: '',
  width: undefined,
  disabled: false,
  arrow: true,
  popperClass: '',
  showAfter: undefined,
  hideAfter: undefined,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhPopoverProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 端侧 props → share LhPopoverState */
export function toPopoverState(props: LhPopoverProps): LhPopoverState {
  return {
    placement: props.placement,
    trigger: props.trigger,
    width: props.width,
    title: props.title,
    visible: props.visible,
    disabled: props.disabled,
    arrow: props.arrow,
    showAfter: props.showAfter,
    hideAfter: props.hideAfter,
  }
}

/** 浮层 class 列表（share getPopoverClass 真源：方位 + 箭头 + popperClass） */
export function getPopoverClasses(props: LhPopoverProps): string[] {
  return getPopoverClass({
    placement: props.placement,
    arrow: props.arrow,
    popperClass: props.popperClass || undefined,
  })
}

/** 浮层内联样式（share getPopoverWidthStyle：宽度；附 z-index） */
export function getPopoverStyleText(props: LhPopoverProps): string {
  const style = getPopoverWidthStyle(props.width)
  style.zIndex = String(resolveZIndex(props))
  return styleToString(style)
}

/** 受控切换的目标 visible（禁用时不响应） */
export function getNextPopoverVisible(props: LhPopoverProps): boolean | undefined {
  if (props.disabled) return undefined
  return !props.visible
}

/**
 * 定位测量输入（ts 层 createSelectorQuery + my.getSystemInfoSync 产出的纯数据）
 */
export interface LhPopoverMeasureInput {
  /** 触发器 rect（SelectorQuery boundingClientRect，视口相对，与 fixed 坐标系一致） */
  triggerRect: LhDOMRectLike
  /** 浮层 rect（复测阶段量得；首次测量浮层尚未渲染时可缺省，按 0 尺寸估计） */
  popperRect?: LhDOMRectLike
  /** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight，非 getWindowViewport()） */
  viewport: { width: number; height: number }
}

/** 定位计算输出（可直接喂 setData） */
export interface LhPopoverPositionResult {
  /** 内联样式串：现有宽度 + z-index 兜底 + position:fixed + left/top + 箭头偏移变量 */
  style: string
  /** flip 后实际生效的方位（覆盖预设类名方位修饰，箭头朝向随之切换） */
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
 * 浮层精确定位包装（B1 批次增强项）：ts 层量得触发器 rect + 视口后调本函数，
 * 内部调 share computePosition 纯数学算 left/top。
 *
 * - 浮层 rect 缺省（首次测量、浮层未渲染）时按 0 尺寸估计：主轴贴边距离正确，
 *   交叉轴自触发器中心起算，待复测阶段（浮层已渲染）补正。
 * - 输出继承 getPopoverStyleText 的全部内容（宽度 + z-index 兜底），追加
 *   position:fixed / left / top / --lh-arrow-offset（share styles 箭头消费）。
 * - 测量值不完整（非有限 rect、零尺寸视口）时返回 undefined，由 ts 层回退
 *   现有 CSS 预设类定位。
 */
export function resolvePopoverPosition(
  props: LhPopoverProps,
  input: LhPopoverMeasureInput,
): LhPopoverPositionResult | undefined {
  if (!isValidTriggerRect(input.triggerRect) || !isValidViewport(input.viewport)) return undefined
  const popper: LhDOMRectLike = input.popperRect
    ? {
        top: input.popperRect.top,
        left: input.popperRect.left,
        width: input.popperRect.width,
        height: input.popperRect.height,
        right: Number.isFinite(input.popperRect.right) ? input.popperRect.right : input.popperRect.left + input.popperRect.width,
        bottom: Number.isFinite(input.popperRect.bottom) ? input.popperRect.bottom : input.popperRect.top + input.popperRect.height,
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
  const style = getPopoverWidthStyle(props.width)
  style.zIndex = String(resolveZIndex(props))
  style.position = 'fixed'
  style.left = `${Math.round(pos.left)}px`
  style.top = `${Math.round(pos.top)}px`
  if (Number.isFinite(pos.arrowOffset)) style['--lh-arrow-offset'] = `${Math.round(pos.arrowOffset)}px`
  return { style: styleToString(style), placement: pos.placement }
}

/** 指定方位下的浮层 class 列表（flip 后的实际方位覆盖 props.placement，share getPopoverClass 真源） */
export function getPopoverClassesFor(props: LhPopoverProps, placement: LhPlacement): string[] {
  return getPopoverClass({
    placement,
    arrow: props.arrow,
    popperClass: props.popperClass || undefined,
  })
}
