/**
 * lh-radio 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Radio props 对齐：value / label / disabled / modelValue
 * （radio-group 模式透传当前选中值）/ type（语义类型）。
 * share 的 isRadioChecked 是选中态计算真源（Object.is 比较）。
 */
import { isRadioChecked } from '@lh-ui/share/lib/core/radio/logic'
import { LH_TYPES_CONST } from '@lh-ui/share/lib/constants'

export interface LhRadioProps {
  /** 该项的值 */
  value: unknown
  label: string
  disabled: boolean
  /** 当前选中值（radio-group 模式由 page 层透传） */
  modelValue: unknown
  /** 语义类型（类名修饰，白名单见 LH_RADIO_TYPES） */
  type: string
}

export const LH_RADIO_DEFAULTS: LhRadioProps = {
  value: undefined,
  label: '',
  disabled: false,
  modelValue: undefined,
  type: 'primary',
}

/** 语义类型白名单（share LH_TYPES_CONST 真源） */
export const LH_RADIO_TYPES = LH_TYPES_CONST

/** 是否为当前选中项（share isRadioChecked 真源） */
export function isRadioSelected(props: LhRadioProps): boolean {
  return isRadioChecked({ modelValue: props.modelValue, value: props.value, checked: false })
}

export function getRadioClasses(props: LhRadioProps): string[] {
  const classes = ['lh-radio']
  if (props.type) classes.push(`lh-radio--${props.type}`)
  if (isRadioSelected(props)) classes.push('lh-radio--checked')
  if (props.disabled) classes.push('lh-radio--disabled')
  return classes
}

/**
 * radio 的 aria 属性包（share core 无 radio 专属 aria，端侧轻量纯函数）
 *
 * 语义按 APG：role="radio" + aria-checked（share isRadioChecked 真源）+
 * aria-disabled；可达名称优先取 props.label（模板内联可见文字兜底）。
 * 【登记】AXML 无法条件渲染属性：label 为空串时 aria-label 以空值落图，
 * 空值下读屏回退内联文字的表现以支付宝开发者工具实测为准。
 */
export interface LhRadioAria {
  role: string
  checked: boolean
  disabled: boolean
  label: string
}

export function getRadioAria(props: LhRadioProps): LhRadioAria {
  return {
    role: 'radio',
    checked: isRadioSelected(props),
    disabled: props.disabled,
    label: props.label,
  }
}
