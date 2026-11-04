/**
 * lh-button 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / react / uniapp 的 Button props 对齐：type / size / plain /
 * block / round / circle / loading / disabled；事件 click。
 * share 的 getClassNames 是类名计算真源（BEM lh-button / lh-button--<mod>）。
 */
import { getClassNames } from '@lh-ui/share/lib/core/button/logic'
import type { LhComponentSize, LhComponentType } from '@lh-ui/share/lib/core/shared/types'
import { getLhConfig } from '../../config-provider/config'

/** button 组件的属性（properties 声明与默认值在此对齐 plus） */
export interface LhButtonProps {
  type: string
  size: string | undefined
  plain: boolean
  block: boolean
  round: boolean
  circle: boolean
  loading: boolean
  disabled: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_BUTTON_DEFAULTS: LhButtonProps = {
  type: 'default',
  size: undefined,
  plain: false,
  block: false,
  round: false,
  circle: false,
  loading: false,
  disabled: false,
}

/**
 * 计算按钮 class 列表
 * size 优先级：props > ConfigProvider 全局 > 默认值 medium（getSize 真源在 share）
 */
export function getButtonClasses(props: LhButtonProps): string[] {
  return getClassNames({
    type: props.type as LhComponentType,
    size: (props.size || getLhConfig().size || 'medium') as LhComponentSize,
    plain: props.plain,
    block: props.block,
    round: props.round,
    circle: props.circle,
    loading: props.loading,
    disabled: props.disabled,
  })
}
