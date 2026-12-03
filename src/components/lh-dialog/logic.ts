/**
 * lh-dialog 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Dialog props 对齐：visible / title / width / top / lockScroll /
 * closeOnClickModal / closeOnPressEscape；事件 close。
 * share 的 canClose / getDialogStyle / getDialogPopperClass 是行为与样式真源。
 * 小程序无 ESC 键，closeOnPressEscape 在端上被忽略（build-styles 同样无
 * prefers 媒体查询），canClose 仍按契约返回布尔值。
 */
import {
  canClose,
  getDialogAria,
  getDialogPopperClass,
  getDialogStyle,
} from '@lh-ui/share/lib/core/dialog/logic'
import type { LhDialogState } from '@lh-ui/share/lib/core/dialog/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

export interface LhDialogProps {
  visible: boolean
  title: string
  width: string | number | undefined
  top: string | undefined
  lockScroll: boolean
  closeOnClickModal: boolean
  closeOnPressEscape: boolean
  position: string | undefined
  zIndex: number | undefined
}

export const LH_DIALOG_DEFAULTS: LhDialogProps = {
  visible: false,
  title: '',
  width: undefined,
  top: undefined,
  lockScroll: true,
  closeOnClickModal: true,
  closeOnPressEscape: true,
  position: 'center',
  zIndex: undefined,
}

/** 弹层 class 列表（share getDialogPopperClass 真源） */
export function getDialogClasses(props: LhDialogProps): string[] {
  return getDialogPopperClass(toDialogState(props))
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex），与 button/avatar 的 size 兜底同款 */
function resolveZIndex(props: LhDialogProps): number | undefined {
  return props.zIndex ?? getLhConfig().zIndex
}

/** 弹层内联样式（share getDialogStyle 真源：top / zIndex / position） */
export function getDialogContentStyle(
  props: LhDialogProps,
): string {
  const style = getDialogStyle({
    top: props.top,
    zIndex: resolveZIndex(props),
    position: props.position as LhDialogState['position'],
  })
  if (props.width !== undefined && props.width !== '') {
    style.width = typeof props.width === 'number' ? `${props.width}px` : String(props.width)
  }
  return styleToString(style as Record<string, string>)
}

/** 端侧 props → share LhDialogState */
function toDialogState(props: LhDialogProps): LhDialogState {
  return {
    visible: props.visible,
    lockScroll: props.lockScroll,
    closeOnClickModal: props.closeOnClickModal,
    closeOnPressEscape: props.closeOnPressEscape,
    width: props.width,
    top: props.top,
    zIndex: resolveZIndex(props),
    position: props.position as LhDialogState['position'],
  }
}

/** 是否允许以 reason 关闭（share canClose 真源） */
export function canDialogClose(props: LhDialogProps, reason: 'modalClick' | 'escape'): boolean {
  return canClose(
    { closeOnClickModal: props.closeOnClickModal, closeOnPressEscape: props.closeOnPressEscape },
    reason,
  )
}

/**
 * 弹层的 aria 属性包（share getDialogAria 真源，端侧展平）：
 * role=dialog + aria-modal=true（声明模态，读屏软件识别为弹出层）。
 */
export interface LhDialogAria {
  role: string
  modal: boolean
}

export function getDialogAriaFields(): LhDialogAria {
  const attrs = getDialogAria()
  return {
    role: String(attrs.role ?? ''),
    modal: attrs['aria-modal'] === true,
  }
}
