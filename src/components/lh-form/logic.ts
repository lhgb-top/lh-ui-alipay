/**
 * lh-form 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Form props 对齐：model / rules / inline /
 * labelPosition / labelWidth / showMessage；事件 validate / reset。
 *
 * share core 的 form 模块是「form + form-item」合一的纯函数集（validateFormField
 * 等字段级函数供 lh-form-item 消费），本组件（lh-form）只承载容器与编排：
 * 经 relations 收集子 lh-form-item 节点，聚合校验 / 重置。
 *
 * 【平台差异登记】
 * - 小程序无 provide/inject，form 的 model / rules / labelWidth / labelPosition /
 *   showMessage 在 link 与自身变化时经 relations 主动下发给每个 form-item
 *  （applyFormItemConfig），与 wxapp lh-timeline 的位置下发同款机制；
 *   form-item 自身的同名 props 优先。
 * - validate() 返回 Promise<Record<string, string>>（字段 → 错误文案，空对象即
 *   全部通过），不采用 plus 的 reject 语义——小程序回调里 reject 处理繁琐，
 *   校验失败由事件 validate 携带 errors 上报，端上简化。
 * - resetFields() 不直接改外层 model（model 是使用方持有的受控数据）：
 *   逐项调 form-item 的 resetField，由 form-item 发 reset 事件携带 initialValue，
 *   使用方据此回写 model（受控回写，与各控件 value 受控语义一致）。
 */
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'

/** 标签位置（plus 的 label-position 契约） */
export type LhFormLabelPosition = 'left' | 'right' | 'top' | 'bottom'

/** 表单组件的属性 */
export interface LhFormProps {
  /** 数据模型（字段值按 prop 路径读取） */
  model: Record<string, unknown>
  /** 校验规则：{ 字段名: LhFormRule[] } */
  rules: Record<string, LhFormRule[]> | undefined
  /** 是否行内布局 */
  inline: boolean
  /** 标签位置 */
  labelPosition: LhFormLabelPosition
  /** 标签宽度（数字为 px） */
  labelWidth: string | number | undefined
  /** 是否显示校验错误文案 */
  showMessage: boolean
}

/** 默认值与 plus 的 withDefaults 对齐 */
export const LH_FORM_DEFAULTS: LhFormProps = {
  model: {},
  rules: undefined,
  inline: false,
  labelPosition: 'right',
  labelWidth: undefined,
  showMessage: true,
}

/** 下发给 form-item 的配置（form 自身 props 的视图） */
export interface LhFormItemConfig {
  model: Record<string, unknown>
  rules: Record<string, LhFormRule[]> | undefined
  labelWidth: string | number | undefined
  labelPosition: LhFormLabelPosition
  showMessage: boolean
}

/** validate 事件 detail 形态 */
export interface LhFormValidateEventDetail {
  errors: Record<string, string>
}

/** 类名列表（share styles/form 的 BEM：lh-form / --inline） */
export function getFormClasses(props: LhFormProps): string[] {
  return ['lh-form', ...(props.inline ? ['lh-form--inline'] : [])]
}

/** 构建下发给 form-item 的配置（默认值兜底，供 relations 推送） */
export function buildFormItemConfig(props: LhFormProps): LhFormItemConfig {
  return {
    model: props.model,
    rules: props.rules,
    labelWidth: props.labelWidth,
    labelPosition: props.labelPosition,
    showMessage: props.showMessage,
  }
}

/** 取字段的规则集（form 级 rules 按字段名索引） */
export function getFieldRules(
  rules: Record<string, LhFormRule[]> | undefined,
  prop: string,
): LhFormRule[] {
  return rules?.[prop] ?? []
}

/** 单项校验器的接口（lh-form-item 节点暴露的方法形态） */
export interface LhFormFieldValidator {
  prop: string
  validate: () => Promise<string | undefined>
}

/**
 * 聚合校验全部字段（不短路：任一成功失败都继续，与 share validateFormField
 * 的异步不短路语义对齐），返回「字段 → 错误文案」对象。
 */
export async function runFormValidation(
  validators: LhFormFieldValidator[],
): Promise<Record<string, string>> {
  const errors: Record<string, string> = {}
  for (const validator of validators) {
    const error = await validator.validate()
    if (error) errors[validator.prop] = error
  }
  return errors
}
