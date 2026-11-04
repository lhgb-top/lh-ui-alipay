/**
 * lh-checkbox 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Checkbox props 对齐：value（选中值）/ label / disabled /
 * checked（受控，由 checkbox-group 维护时透传）。
 * share 的 isCheckboxChecked / toggleCheckboxValue 是选中态计算真源。
 */
import { isCheckboxChecked, toggleCheckboxValue } from '@lh-ui/share/lib/core/checkbox/logic'

export interface LhCheckboxProps {
  /** 该项的值（checkbox-group 模式下 collect 到 modelValue） */
  value: unknown
  label: string
  disabled: boolean
  /** 受控选中态（单项使用时由使用方维护） */
  checked: boolean
}

export const LH_CHECKBOX_DEFAULTS: LhCheckboxProps = {
  value: undefined,
  label: '',
  disabled: false,
  checked: false,
}

/** 判断某值是否在已选集合内（group 模式由 page 层计算后透传 checked） */
export function isValueChecked(values: unknown[], value: unknown): boolean {
  return isCheckboxChecked(values, value)
}

/** 切换已选集合（返回新数组，不可变） */
export function toggleValues(values: unknown[], value: unknown, checked: boolean): unknown[] {
  return toggleCheckboxValue(values, value, checked)
}

/** checkbox class 列表 */
export function getCheckboxClasses(props: LhCheckboxProps): string[] {
  return [
    'lh-checkbox',
    props.checked && 'lh-checkbox--checked',
    props.disabled && 'lh-checkbox--disabled',
  ].filter(Boolean) as string[]
}
