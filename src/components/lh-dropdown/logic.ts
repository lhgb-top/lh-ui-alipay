/**
 * lh-dropdown 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Dropdown props 对齐：visible / placement /
 * disabled / hideOnClick / popperClass / maxHeight；事件 visible-change /
 * command / close。share 的 getDropdownClass（菜单类名，含方位修饰）、
 * getDropdownItemClass（菜单项类名）、getDropdownMenuStyle（maxHeight 滚动）
 * 是真源。
 *
 * 【平台差异登记】
 * - 菜单定位为 SelectorQuery 测量 + share popper 纯数学（computePosition）：
 *   visible=true 时由 ts 层量触发器 rect（boundingClientRect 视口相对）与
 *   my.getSystemInfoSync() 视口尺寸，喂 resolveDropdownPosition 算出
 *   position:fixed + left/top 内联样式（覆盖预设 class 的 top/left，class 保留
 *   flip 后方位修饰）；测量失败（res 为空 / rect 非有限 / getSystemInfoSync
 *   异常）时回退纯 CSS 预设类（fixed + placement 枚举映射到预设类），降级路径
 *   见 ts 层头注释。与 popover/tooltip 的差异：菜单面板无箭头，不输出
 *   --lh-arrow-offset；maxHeight 滚动样式由 share getDropdownMenuStyle 继承。
 *   测量在 observer 内发起、exec 回调异步于渲染 flush 之后，菜单节点可测性
 *   以支付宝开发者工具实测为准（R3 风险登记同源）。
 * - 触发方式无 hover / contextmenu 鼠标语义，统一为 onTap 受控切换：
 *   组件本身不持有 visible，点按触发器发 visible-change 事件由外层控制。
 * - 菜单数据走 items prop（plus / uniapp 的 dropdown-item 子组件形式在小程序
 *   需 relations 联动，端上简化为数据驱动数组），command 事件回传 command 与原 item。
 */
import {
  getDropdownClass,
  getDropdownItemAria,
  getDropdownItemClass,
  getDropdownMenuAria,
  getDropdownMenuStyle,
  getDropdownTriggerAria,
} from '@lh-ui/share/lib/core/dropdown/logic'
import { computePosition } from '@lh-ui/share/lib/core/shared/popper'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import type {
  LhDropdownItemState,
  LhDropdownPlacement,
  LhDropdownTrigger,
} from '@lh-ui/share/lib/core/dropdown/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 菜单项（数据驱动形态：label 必填，command 缺省时回退 index） */
export interface LhDropdownItem {
  /** 菜单项文案 */
  label: string
  /** 命令标识（未传时回退该项下标） */
  command?: string | number
  /** 禁用 */
  disabled?: boolean
  /** 显示分割线 */
  divided?: boolean
}

/** 下拉菜单组件的属性 */
export interface LhDropdownProps {
  /** 是否显示菜单（受控） */
  visible: boolean
  /** 菜单项数据 */
  items: LhDropdownItem[]
  /** 展示位置（纯 CSS 预设映射） */
  placement: LhDropdownPlacement
  /** 触发方式（端上无 hover 语义，统一 onTap） */
  trigger: LhDropdownTrigger
  /** 是否禁用 */
  disabled: boolean
  /** 点击菜单项后是否关闭 */
  hideOnClick: boolean
  /** 菜单最大高度（数字为 px） */
  maxHeight: string | number | undefined
  /** 弹出层自定义类名 */
  popperClass: string
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus / share 常量对齐 */
export const LH_DROPDOWN_DEFAULTS: LhDropdownProps = {
  visible: false,
  items: [] as LhDropdownItem[],
  placement: 'bottom-start',
  trigger: 'click',
  disabled: false,
  hideOnClick: true,
  maxHeight: undefined,
  popperClass: '',
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhDropdownProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 菜单 class 列表（share getDropdownClass 真源：方位修饰 + popperClass） */
export function getDropdownMenuClasses(props: LhDropdownProps): string[] {
  return getDropdownClass({ placement: props.placement, popperClass: props.popperClass || undefined })
}

/** 菜单内联样式（share getDropdownMenuStyle：maxHeight + 滚动；附 z-index） */
export function getDropdownMenuStyleText(props: LhDropdownProps): string {
  const style = getDropdownMenuStyle(props.maxHeight)
  style.zIndex = String(resolveZIndex(props))
  return styleToString(style)
}

/** 单个菜单项 class 列表（share getDropdownItemClass 真源） */
export function getDropdownItemClasses(item: LhDropdownItem): string[] {
  const state: LhDropdownItemState = {
    command: item.command,
    disabled: item.disabled,
    divided: item.divided,
  }
  return getDropdownItemClass(state)
}

/** 菜单浮层节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
export const DROPDOWN_MENU_ID = 'lh-dropdown-popper'

/**
 * 触发器的 aria 属性（share getDropdownTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=menu + aria-controls 指向菜单浮层；
 * 禁用时附 aria-disabled。
 */
export interface LhDropdownTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getDropdownTriggerAriaFields(props: LhDropdownProps): LhDropdownTriggerAria {
  const attrs = getDropdownTriggerAria(props.visible, DROPDOWN_MENU_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled,
  }
}

/** 菜单浮层的 aria（share getDropdownMenuAria 真源）：role=menu */
export function getDropdownMenuRole(): string {
  return String(getDropdownMenuAria(DROPDOWN_MENU_ID).role ?? '')
}

/**
 * 预计算菜单项渲染视图（直接喂 setData）：
 * 每项含原始 label / command 与 class 字符串与 aria 展平字段，模板零计算渲染。
 * command 缺省时回退该项下标（与 plus 的 command 默认语义对齐）。
 */
export interface LhDropdownItemView {
  key: string
  label: string
  command: string | number
  classes: string
  /** 项 aria（share getDropdownItemAria 真源展平） */
  ariaRole: string
  ariaDisabled: boolean
}

export function buildDropdownItems(props: LhDropdownProps): LhDropdownItemView[] {
  return props.items.map((item, index) => {
    const command = item.command ?? index
    const attrs = getDropdownItemAria({ disabled: !!item.disabled })
    return {
      key: String(command),
      label: item.label,
      command,
      classes: getDropdownItemClasses(item).join(' '),
      ariaRole: String(attrs.role ?? ''),
      ariaDisabled: attrs['aria-disabled'] === true,
    }
  })
}

/** 受控切换的目标 visible（禁用时不响应） */
export function getNextVisible(props: LhDropdownProps): boolean | undefined {
  if (props.disabled) return undefined
  return !props.visible
}

/**
 * 定位测量输入（ts 层 createSelectorQuery + my.getSystemInfoSync 产出的纯数据）
 */
export interface LhDropdownMeasureInput {
  /** 触发器 rect（SelectorQuery boundingClientRect，视口相对，与 fixed 坐标系一致） */
  triggerRect: LhDOMRectLike
  /** 菜单 rect（复测阶段量得；首次测量菜单尚未渲染时可缺省，按 0 尺寸估计） */
  popperRect?: LhDOMRectLike
  /** 视口尺寸（my.getSystemInfoSync 的 windowWidth / windowHeight，非 getWindowViewport()） */
  viewport: { width: number; height: number }
}

/** 定位计算输出（可直接喂 setData） */
export interface LhDropdownPositionResult {
  /** 内联样式串：现有 maxHeight/滚动 + z-index 兜底 + position:fixed + left/top（菜单无箭头） */
  style: string
  /** flip 后实际生效的方位（覆盖预设类名方位修饰） */
  placement: LhDropdownPlacement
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
 * 菜单精确定位包装（与 resolvePopoverPosition 同款链路）：ts 层量得触发器
 * rect + 视口后调本函数，内部调 share computePosition 纯数学算 left/top。
 *
 * - 菜单 rect 缺省（首次测量、菜单未渲染）时按 0 尺寸估计：主轴贴边距离正确，
 *   交叉轴自触发器对齐点起算，待复测阶段（菜单已渲染）补正。
 * - 输出继承 getDropdownMenuStyleText 的全部内容（maxHeight 滚动 + z-index
 *   兜底），追加 position:fixed / left / top；菜单面板无箭头（share styles
 *   无箭头 BEM），不输出 --lh-arrow-offset。
 * - 测量值不完整（非有限 rect、零尺寸视口）时返回 undefined，由 ts 层回退
 *   现有 CSS 预设类定位。
 */
export function resolveDropdownPosition(
  props: LhDropdownProps,
  input: LhDropdownMeasureInput,
): LhDropdownPositionResult | undefined {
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
  const style = getDropdownMenuStyle(props.maxHeight)
  style.zIndex = String(resolveZIndex(props))
  style.position = 'fixed'
  style.left = `${Math.round(pos.left)}px`
  style.top = `${Math.round(pos.top)}px`
  return { style: styleToString(style), placement: pos.placement }
}

/** 指定方位下的菜单 class 列表（flip 后的实际方位覆盖 props.placement，share getDropdownClass 真源） */
export function getDropdownMenuClassesFor(props: LhDropdownProps, placement: LhDropdownPlacement): string[] {
  return getDropdownClass({ placement, popperClass: props.popperClass || undefined })
}
