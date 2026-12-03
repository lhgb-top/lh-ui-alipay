/**
 * lh-popconfirm 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Popconfirm props 对齐：visible / type / placement /
 * trigger / title / confirmText / cancelText / confirmButtonType / disabled /
 * showIcon / popperClass / showAfter / hideAfter；事件 confirm / cancel /
 * visible-change / close。share 的 getPopconfirmClass（浮层类名：语气 + 方位
 * 修饰）、getPopconfirmIconName（语气图标名）、getDefaultDelay（显隐延迟）
 * 是真源。
 *
 * 【平台差异登记】
 * - 气泡定位为 SelectorQuery 测量 + share popper 纯数学（computePosition）：
 *   visible=true 时由 ts 层量触发器 rect（boundingClientRect 视口相对）与
 *   my.getSystemInfoSync() 视口尺寸，喂 resolvePopconfirmPosition 算出
 *   position:fixed + left/top 内联样式（覆盖预设 class 的 top/left，class 保留
 *   flip 后方位修饰）；测量失败（res 为空 / rect 非有限 / getSystemInfoSync
 *   异常）时回退纯 CSS 预设类（fixed + placement 枚举映射到预设类），降级路径
 *   见 ts 层头注释。测量在 observer 内发起、exec 回调异步于渲染 flush 之后，
 *   浮层节点可测性以支付宝开发者工具实测为准（R3 风险登记同源）。
 * - 触发无 hover / focus 鼠标语义，统一为 onTap 受控切换：组件本身不持有
 *   visible，点按触发器发 visible-change 事件由外层控制。
 * - share 的 showAfter / hideAfter 延迟语义（getDefaultDelay 保留接口与契约
 *   计算）端上简化为立即显示/隐藏——无 enter/leave 进出语义。
 * - canCloseOnEscape：小程序无 ESC 键，声明但端上忽略。
 * - 确认 / 取消文案默认值走 share locales 单例（红线 1：文案不持有副本），
 *   外层可用 confirm-text / cancel-text 覆盖。
 */
import {
  getPopconfirmClass,
  getPopconfirmIconName,
  getPopconfirmPopperAria,
  getPopconfirmTriggerAria,
} from '@lh-ui/share/lib/core/popconfirm/logic'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhDOMRectLike, LhPlacement } from '@lh-ui/share/lib/core/shared/popper'
import type { LhPopconfirmState, LhPopconfirmTrigger, LhPopconfirmType } from '@lh-ui/share/lib/core/popconfirm/types'

/** 方位（share 以 LhPlacement 导出，端侧按组件前缀别名消费） */
export type LhPopconfirmPlacement = LhPlacement
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 气泡浮层节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const POPCONFIRM_POPPER_ID = 'lh-popconfirm-popper'

/**
 * 触发器的 aria 属性（share getPopconfirmTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=true + aria-controls 指向气泡；
 * 禁用时附 aria-disabled。
 */
export interface LhPopconfirmTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getPopconfirmTriggerAriaFields(props: LhPopconfirmProps): LhPopconfirmTriggerAria {
  const attrs = getPopconfirmTriggerAria(props.visible, POPCONFIRM_POPPER_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/**
 * 气泡浮层的 aria（share getPopconfirmPopperAria 真源）：role=alertdialog
 * （确认气泡以 dialog 语义呈现，读屏软件识别为需确认的弹出层）。
 */
export function getPopconfirmPopperRole(): string {
  return String(getPopconfirmPopperAria(POPCONFIRM_POPPER_ID).role ?? '')
}

/** 气泡确认框组件的属性 */
export interface LhPopconfirmProps {
  /** 是否显示（受控） */
  visible: boolean
  /** 确认语气 */
  type: LhPopconfirmType
  /** 展示位置（纯 CSS 预设映射） */
  placement: LhPopconfirmPlacement
  /** 触发方式（端上无 hover/focus 语义，统一 onTap） */
  trigger: LhPopconfirmTrigger
  /** 确认内容 */
  title: string
  /** 确认按钮文案（未传时取语言包 popconfirm.confirm） */
  confirmText: string
  /** 取消按钮文案（未传时取语言包 popconfirm.cancel） */
  cancelText: string
  /** 确认按钮类型 */
  confirmButtonType: 'default' | 'primary'
  /** 是否禁用 */
  disabled: boolean
  /** 是否显示语气图标 */
  showIcon: boolean
  /** 弹出层自定义类名 */
  popperClass: string
  /** 延迟显示时间(ms)（端上简化为立即，保留契约） */
  showAfter: number | undefined
  /** 延迟隐藏时间(ms)（端上简化为立即，保留契约） */
  hideAfter: number | undefined
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus / share 常量对齐（按钮文案默认取语言包，见 resolve*） */
export const LH_POPCONFIRM_DEFAULTS: LhPopconfirmProps = {
  visible: false,
  type: 'warning',
  placement: 'top',
  trigger: 'click',
  title: '',
  confirmText: '',
  cancelText: '',
  confirmButtonType: 'primary',
  disabled: false,
  showIcon: true,
  popperClass: '',
  showAfter: undefined,
  hideAfter: undefined,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhPopconfirmProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 端侧 props → share LhPopconfirmState */
export function toPopconfirmState(props: LhPopconfirmProps): LhPopconfirmState {
  return {
    type: props.type,
    trigger: props.trigger,
    placement: props.placement,
    visible: props.visible,
    disabled: props.disabled,
    showIcon: props.showIcon,
  }
}

/** 浮层 class 列表（share getPopconfirmClass 真源：语气 + 方位 + popperClass） */
export function getPopconfirmClasses(props: LhPopconfirmProps): string[] {
  return getPopconfirmClass({
    type: props.type,
    placement: props.placement,
    popperClass: props.popperClass || undefined,
  })
}

/** 语气图标名（share getPopconfirmIconName 真源） */
export function getPopconfirmIcon(props: LhPopconfirmProps): string {
  return getPopconfirmIconName(props.type)
}

/** 确认按钮文案：props > 语言包兜底 */
export function resolveConfirmText(props: LhPopconfirmProps): string {
  return props.confirmText || lhlocale.t('popconfirm.confirm', '确定')
}

/** 取消按钮文案：props > 语言包兜底 */
export function resolveCancelText(props: LhPopconfirmProps): string {
  return props.cancelText || lhlocale.t('popconfirm.cancel', '取消')
}

/** 浮层内联样式（附 z-index；share 无宽度样式契约） */
export function getPopconfirmStyleText(props: LhPopconfirmProps): string {
  return styleToString({ zIndex: String(resolveZIndex(props)) })
}

/** 受控切换的目标 visible（禁用时不响应） */
export function getNextPopconfirmVisible(props: LhPopconfirmProps): boolean | undefined {
  if (props.disabled) return undefined
  return !props.visible
}

/**
 * 定位测量输入（ts 层 createSelectorQuery + my.getSystemInfoSync 产出的纯数据）
 */
export interface LhPopconfirmMeasureInput {
  /** 触发器 rect（SelectorQuery boundingClientRect，视口相对，与 fixed 坐标系一致） */
  triggerRect: LhDOMRectLike
  /** 气泡 rect（复测阶段量得；首次测量浮层尚未渲染时可缺省，按 0 尺寸估计） */
  popperRect?: LhDOMRectLike
  /** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight，非 getWindowViewport()） */
  viewport: { width: number; height: number }
}

/** 定位计算输出（可直接喂 setData） */
export interface LhPopconfirmPositionResult {
  /** 内联样式串：现有 z-index 兜底 + position:fixed + left/top + 箭头偏移变量 */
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
 * 气泡精确定位包装（与 resolvePopoverPosition 同款链路）：ts 层量得触发器
 * rect + 视口后调本函数，内部调 share computePosition 纯数学算 left/top。
 *
 * - 气泡 rect 缺省（首次测量、浮层未渲染）时按 0 尺寸估计：主轴贴边距离正确，
 *   交叉轴自触发器中心起算，待复测阶段（浮层已渲染）补正。
 * - 输出继承 getPopconfirmStyleText 的全部内容（z-index 兜底），追加
 *   position:fixed / left / top / --lh-arrow-offset（share styles 箭头消费）。
 * - 测量值不完整（非有限 rect、零尺寸视口）时返回 undefined，由 ts 层回退
 *   现有 CSS 预设类定位。
 */
export function resolvePopconfirmPosition(
  props: LhPopconfirmProps,
  input: LhPopconfirmMeasureInput,
): LhPopconfirmPositionResult | undefined {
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
  const style: Record<string, string> = { zIndex: String(resolveZIndex(props)) }
  style.position = 'fixed'
  style.left = `${Math.round(pos.left)}px`
  style.top = `${Math.round(pos.top)}px`
  if (Number.isFinite(pos.arrowOffset)) style['--lh-arrow-offset'] = `${Math.round(pos.arrowOffset)}px`
  return { style: styleToString(style), placement: pos.placement }
}

/** 指定方位下的气泡 class 列表（flip 后的实际方位覆盖 props.placement，share getPopconfirmClass 真源） */
export function getPopconfirmClassesFor(props: LhPopconfirmProps, placement: LhPlacement): string[] {
  return getPopconfirmClass({
    type: props.type,
    placement,
    popperClass: props.popperClass || undefined,
  })
}
