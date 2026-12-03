/**
 * lh-drawer 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Drawer props 对齐：visible（modelValue）/ title /
 * direction / size / maskClosable / showClose / lockScroll / closeOnEsc；
 * 事件 close（reason: maskClick / close）。
 * share 的 getDrawerClass（方向类名）、getDrawerPanelStyle（面板尺寸）、
 * canDrawerClose（关闭闸门）、shouldDrawerTrapFocus（圈焦判定）是真源。
 *
 * 【平台差异登记】
 * - 小程序无 DOM 测量与 teleport，抽屉定位为纯 CSS 预设（fixed +
 *   direction 枚举映射到预设类：left/right 贴左右并满高动画滑入，
 *   top/bottom 贴上下），精确 rect 定位留待 SelectorQuery 增强。
 * - shouldDrawerTrapFocus 只取布尔返回值，不引入 focus-trap（强 DOM 依赖），
 *   圈焦在端上无意义，登记忽略。
 * - lockScroll：小程序无 body 滚动锁定，由遮罩 catchTouchMove 拦截兜底。
 * - closeOnEsc：小程序无 ESC 键，声明但端上忽略；canDrawerClose 仍按契约返回。
 */
import {
  canDrawerClose,
  getDrawerClass,
  getDrawerPanelStyle,
  normalizeDrawerSize,
  shouldDrawerTrapFocus,
} from '@lh-ui/share/lib/core/drawer/logic'
import type { LhDrawerDirection, LhDrawerState } from '@lh-ui/share/lib/core/drawer/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 抽屉组件的属性 */
export interface LhDrawerProps {
  /** 是否显示（受控） */
  visible: boolean
  /** 标题 */
  title: string
  /** 方向 */
  direction: LhDrawerDirection
  /** 尺寸：数字为 px，字符串支持百分比（左右作用于宽，上下作用于高） */
  size: string | number | undefined
  /** 点击遮罩是否关闭（share 默认 false，避免误触） */
  maskClosable: boolean
  /** 是否显示关闭按钮 */
  showClose: boolean
  /** 是否锁定页面滚动（端上由遮罩拦截兜底） */
  lockScroll: boolean
  /** 是否响应 Esc 关闭（端上无 ESC，忽略） */
  closeOnEsc: boolean
  /** 层级 */
  zIndex: number | undefined
}

/** 默认值与 plus / share 常量对齐 */
export const LH_DRAWER_DEFAULTS: LhDrawerProps = {
  visible: false,
  title: '',
  direction: 'right',
  size: undefined,
  maskClosable: false,
  showClose: true,
  lockScroll: true,
  closeOnEsc: true,
  zIndex: undefined,
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(props: LhDrawerProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 端侧 props → share LhDrawerState */
function toDrawerState(props: LhDrawerProps): LhDrawerState {
  return {
    modelValue: props.visible,
    direction: props.direction,
    size: props.size,
    title: props.title,
    maskClosable: props.maskClosable,
    showClose: props.showClose,
    lockScroll: props.lockScroll,
    closeOnEsc: props.closeOnEsc,
  }
}

/** 抽屉与遮罩 class 列表（share getDrawerClass 真源） */
export function getDrawerClasses(props: LhDrawerProps): string[] {
  return getDrawerClass({ direction: props.direction })
}

/** 面板内联样式（share getDrawerPanelStyle：方向决定作用于宽或高；附 z-index） */
export function getDrawerPanelStyleText(props: LhDrawerProps): string {
  const style = getDrawerPanelStyle(props.direction, props.size)
  style.zIndex = String(resolveZIndex(props))
  return styleToString(style)
}

/** 尺寸归一化（数字 → px，未传回退 30%） */
export function getDrawerSizeText(props: LhDrawerProps): string {
  return normalizeDrawerSize(props.size)
}

/** 是否允许以 reason 关闭（share canDrawerClose 真源） */
export function canDrawerCloseBy(props: LhDrawerProps, reason: 'maskClick' | 'escape'): boolean {
  return canDrawerClose(toDrawerState(props), reason)
}

/** 是否应圈住焦点（share shouldDrawerTrapFocus 真源，端上不接入 focus-trap，仅取返回值登记） */
export function shouldTrapFocus(props: LhDrawerProps): boolean {
  return shouldDrawerTrapFocus(toDrawerState(props))
}
