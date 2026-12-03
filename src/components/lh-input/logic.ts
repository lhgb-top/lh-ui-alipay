/**
 * lh-input 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 Input props 对齐：value / type / size / label / labelPosition /
 * placeholder / maxlength / minlength / disabled / clearable / showWordLimit；
 * 事件 input / focus / blur / clear / change。
 * share 的纯函数是字数统计 / 浮动 label / wrapper 修饰类的真源。
 */
import {
  clampString,
  getInputAria,
  getInputLabelClassNames,
  getInputStyle,
  getInputWrapperModifiers,
  getWordCount,
  shouldShowWordLimit,
} from '@lh-ui/share/lib/core/input/logic'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'
import type { LhInputLabelPosition } from '@lh-ui/share/lib/core/input/types'

export interface LhInputProps {
  value: string
  type: string
  size: string | undefined
  label: string
  labelPosition: string
  placeholder: string
  password: boolean
  disabled: boolean
  clearable: boolean
  showWordLimit: boolean
  maxlength: number | undefined
  minlength: number | undefined
  /** 聚焦态（float label 浮起条件之一） */
  focused: boolean
}

export const LH_INPUT_DEFAULTS: LhInputProps = {
  value: '',
  type: 'text',
  size: undefined,
  label: '',
  labelPosition: 'float',
  placeholder: '',
  password: false,
  disabled: false,
  clearable: false,
  showWordLimit: false,
  maxlength: undefined,
  minlength: undefined,
  focused: false,
}

/** 受控输入回调的返回值（与原生 input 事件 detail 形态对齐） */
export interface LhInputEventDetail {
  value: string
}

/** 字数统计文本（`count/maxlength`） */
export function getWordCountText(props: LhInputProps): string {
  return getWordCount({ value: props.value, maxlength: props.maxlength })
}

/** 是否展示字数统计 */
export function shouldShowLimit(props: LhInputProps): boolean {
  return props.showWordLimit || shouldShowWordLimit({ maxlength: props.maxlength, minlength: props.minlength })
}

/** label 元素 class 列表 */
export function getLabelClasses(
  props: Pick<LhInputProps, 'value' | 'labelPosition'> & { focused: boolean },
): string[] {
  return getInputLabelClassNames({
    value: props.value,
    isFocused: props.focused,
    labelPosition: props.labelPosition as LhInputLabelPosition,
  })
}

/** wrapper class 列表（含 lh-input 自身） */
export function getWrapperClasses(props: LhInputProps): string[] {
  return [
    'lh-input',
    ...getInputWrapperModifiers({
      value: props.value,
      label: props.label,
      labelPosition: props.labelPosition as LhInputLabelPosition,
    }),
    props.disabled && 'lh-input--disabled',
  ].filter(Boolean) as string[]
}

/** 控件内联样式（尺寸 padding / font-size 映射，share getInputStyle 真源） */
export function getInputStyleText(props: LhInputProps): string {
  const style = getInputStyle(props.size || getLhConfig().size || 'medium')
  return styleToString(style as Record<string, string>)
}

/** 输入值钳制（maxlength） */
export function clampInputValue(value: string, maxlength?: number): string {
  return clampString(value, maxlength)
}

/**
 * 输入框的 aria 属性包（share getInputAria 真源，端侧展平为 AXML 可绑字段）
 *
 * 语义：AXML 的 `<label>` 元素无法经 for/id 关联内置 `<input>`，
 * 可达名称走 aria-label：有可见 label 用 label，否则回退 placeholder
 * （placeholder 本身可被读屏播报，显式落图保持口径一致）。
 */
export interface LhInputAria {
  /** aria-label：label 优先，placeholder 兜底，两者皆空输出空串 */
  label: string
}

export function getInputAriaFields(props: LhInputProps): LhInputAria {
  const attrs = getInputAria({ label: props.label || props.placeholder })
  return { label: String(attrs['aria-label'] ?? '') }
}
