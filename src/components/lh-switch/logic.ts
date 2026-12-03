/**
 * lh-switch 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Switch props 对齐：checked / disabled / loading / size /
 * activeText / inactiveText；事件 change。
 * share 的 getSwitchClassNames / getSwitchLabel 是类名与文案真源。
 */
import { getSwitchClassNames, getSwitchLabel, getSwitchAria } from '@lh-ui/share/lib/core/switch/logic'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import type { LhSwitchState } from '@lh-ui/share/lib/core/switch/types'
import { getLhConfig } from '../../config-provider/config'

export interface LhSwitchProps {
  checked: boolean
  disabled: boolean
  loading: boolean
  size: string | undefined
  activeText: string
  inactiveText: string
}

export const LH_SWITCH_DEFAULTS: LhSwitchProps = {
  checked: false,
  disabled: false,
  loading: false,
  size: undefined,
  activeText: '',
  inactiveText: '',
}

export function getSwitchClasses(props: LhSwitchProps): string[] {
  return getSwitchClassNames(toSwitchState(props))
}

/** 当前文案（share getSwitchLabel 真源：选中取 activeText 否则 inactiveText） */
export function getSwitchLabelText(props: LhSwitchProps): string {
  return getSwitchLabel(toSwitchState(props))
}

/**
 * 开关 aria 属性包（share getSwitchAria 真源展平为 AXML 可绑定的数据字段）
 *
 * role="switch" + aria-checked；disabled / loading 时 aria-disabled（share 真源）。
 * aria-label 取当前文案（share getSwitchLabel 真源：选中 activeText 否则
 * inactiveText，与模板内联可见文字一致）；两者都未设时空串落图，空值下读屏
 * 回退内联文字的表现以支付宝开发者工具实测为准（同 lh-checkbox 登记）。
 */
export interface LhSwitchAria {
  role: string
  checked: boolean
  disabled: boolean
  label: string
}

export function getSwitchAriaAttrs(props: LhSwitchProps): LhSwitchAria {
  const aria = getSwitchAria({
    checked: props.checked,
    disabled: props.disabled,
    loading: props.loading,
  })
  return {
    role: String(aria.role ?? 'switch'),
    checked: aria['aria-checked'] === true,
    disabled: aria['aria-disabled'] === true,
    label: getSwitchLabelText(props),
  }
}

/** 端侧 props → share LhSwitchState（size 走 全局兜底 + cast） */
function toSwitchState(props: LhSwitchProps): LhSwitchState {
  return {
    checked: props.checked,
    disabled: props.disabled,
    loading: props.loading,
    name: '',
    size: (props.size || getLhConfig().size || 'medium') as LhComponentSize,
    activeText: props.activeText,
    inactiveText: props.inactiveText,
  }
}
