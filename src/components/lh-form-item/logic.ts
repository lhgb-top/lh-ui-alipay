/**
 * lh-form-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 FormItem props 对齐：prop / label / rules /
 * required / labelWidth / labelPosition / showMessage；事件 validate / reset。
 * share core 的 getFormFieldValue（prop 路径取值）、validateFormField（按序求值，
 * 异步不短路）是校验真源。
 *
 * share core 的 form 模块是「form + form-item」合一的纯函数集——本组件消费其中
 * 字段级函数（字段取值 / 校验 / 空值判定），容器编排由配套组件 lh-form 承载
 * （拆目录依据：share form 模块含 form-item 逻辑）。
 *
 * 【平台差异登记】
 * - 无 provide/inject：form 的 model / rules / 标签配置由 lh-form 经 relations
 *   下发（applyFormItemConfig 写入 data.config，observer 驱动重算）；item 自身
 *   的 rules / labelWidth / labelPosition props 优先，找不到再回退 form 级 rules。
 * - 必填文案走语言包 form.required（share core 无文案红线，四端统一透传）。
 * - 校验失败文案渲染为 .lh-form-item__error；share 的无障碍属性包
 *  （getFormFieldAria / getFormFieldErrorId）经 logic 层展平为 camelCase
 *   字段落图（内容区 aria-required / aria-invalid / aria-describedby 指向
 *   错误文案元素，见下方 getFormItemAriaFields）。
 * - resetField() 不改外层 model（受控数据归使用方）：清错误并发 reset 事件
 *   携带 initialValue，由使用方回写。
 */
import { getFormFieldAria, getFormFieldErrorId, getFormFieldValue, validateFormField } from '@lh-ui/share/lib/core/form/logic'
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getFieldRules } from '../lh-form/logic'
import type { LhFormItemConfig, LhFormLabelPosition } from '../lh-form/logic'
export type { LhFormItemConfig, LhFormLabelPosition } from '../lh-form/logic'
import { styleToString } from '../../utils/props'

/** 默认下发配置（无父 form 时的兜底，labelPosition 回退 right） */
export const LH_FORM_ITEM_CONFIG_DEFAULTS: LhFormItemConfig = {
  model: {},
  rules: undefined,
  labelWidth: undefined,
  labelPosition: 'right',
  showMessage: true,
}

/** 表单项组件的属性 */
export interface LhFormItemProps {
  /** 字段名（支持 a.b 路径，share getFormFieldValue 真源解析） */
  prop: string
  /** 标签文案 */
  label: string
  /** 字段级规则（未传时回退 form 级 rules[prop]） */
  rules: LhFormRule[]
  /** 是否必填（追加红星；同时参与校验合成） */
  required: boolean
  /** 标签宽度（数字为 px；未传时回退 form 级 labelWidth） */
  labelWidth: string | number | undefined
  /** 标签位置（未传时回退 form 级 labelPosition） */
  labelPosition: string
  /** 是否显示校验错误文案（form 级 showMessage 同时生效） */
  showMessage: boolean
  /** 独立取值：传值时优先于 form model 的 prop 路径取值（无父 form 场景） */
  value: unknown
}

/** 默认值与 plus 的 withDefaults 对齐 */
export const LH_FORM_ITEM_DEFAULTS: LhFormItemProps = {
  prop: '',
  label: '',
  rules: [] as LhFormRule[],
  required: false,
  labelWidth: undefined,
  labelPosition: '',
  showMessage: true,
  value: undefined,
}

/** validate 事件 detail 形态 */
export interface LhFormItemValidateEventDetail {
  prop: string
  error: string
  valid: boolean
}

/** reset 事件 detail 形态 */
export interface LhFormItemResetEventDetail {
  prop: string
  initialValue: unknown
}

/** 端侧 props + 下发配置 → 合并视图（模板渲染所需） */
export interface LhFormItemView {
  classes: string[]
  labelStyle: string
  showStar: boolean
}

/** 标签位置归一：item prop > form 下发 > right */
export function resolveLabelPosition(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): LhFormLabelPosition {
  const position = props.labelPosition || config.labelPosition || 'right'
  return position as LhFormLabelPosition
}

/** 标签宽度归一：item prop > form 下发 */
export function resolveLabelWidth(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): string | number | undefined {
  return props.labelWidth ?? config.labelWidth
}

/** 是否显示错误文案：item showMessage 与 form showMessage 同时为真 */
export function shouldShowMessage(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): boolean {
  return props.showMessage && config.showMessage
}

/** 类名列表（share styles/form 的 BEM：lh-form-item / --<label-position>） */
export function getFormItemClasses(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): string[] {
  return ['lh-form-item', `lh-form-item--${resolveLabelPosition(props, config)}`]
}

/** 标签内联样式（labelWidth 数字补 px；share styles 不承载宽度） */
export function getFormItemLabelStyleText(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): string {
  const labelWidth = resolveLabelWidth(props, config)
  if (labelWidth === undefined || labelWidth === '') return ''
  const width = typeof labelWidth === 'number' ? `${labelWidth}px` : String(labelWidth)
  return styleToString({ width })
}

/** 生效规则：item rules 优先，空数组回退 form 级 rules[prop] */
export function getMergedRules(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): LhFormRule[] {
  if (props.rules.length > 0) return props.rules
  return getFieldRules(config.rules, props.prop)
}

/** 是否展示必填红星：required prop 或任一生效规则声明 required */
export function isRequiredStar(
  props: LhFormItemProps,
  rules: LhFormRule[],
): boolean {
  return props.required || rules.some((rule) => rule.required)
}

/** 字段当前值：value prop 优先，否则按 prop 路径从 form model 取（share getFormFieldValue 真源） */
export function getItemFieldValue(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): unknown {
  if (props.value !== undefined) return props.value
  return getFormFieldValue(config.model || {}, props.prop)
}

/**
 * 按 trigger 过滤规则（share LhFormRule.trigger 声明由 UI 层解释）：
 * trigger 未传（整表校验）时全部生效，否则只取匹配 trigger 或未声明 trigger 的规则。
 */
export function filterRulesByTrigger(
  rules: LhFormRule[],
  trigger: string | undefined,
): LhFormRule[] {
  if (!trigger) return rules
  return rules.filter((rule) => rule.trigger === undefined || rule.trigger === trigger)
}

/**
 * 校验单项字段（share validateFormField 真源，异步不短路）。
 *
 * required 缺文案时透传语言包 form.required（core 无文案红线的端侧补偿）；
 * 非必填且空值时跳过全部规则（与 core 约定一致：没填不报错）。
 */
export async function validateItemField(
  props: LhFormItemProps,
  config: LhFormItemConfig,
  trigger?: string,
): Promise<string | undefined> {
  const rules = filterRulesByTrigger(getMergedRules(props, config), trigger)
  const value = getItemFieldValue(props, config)
  const result = validateFormField(
    value,
    rules,
    config.model || {},
    lhlocale.t('form.required', '此项为必填'),
  )
  return result
}

/** 预计算渲染视图（直接喂 setData） */
export function buildFormItemView(
  props: LhFormItemProps,
  config: LhFormItemConfig,
): LhFormItemView {
  return {
    classes: getFormItemClasses(props, config),
    labelStyle: getFormItemLabelStyleText(props, config),
    showStar:
      isRequiredStar(props, getMergedRules(props, config)) && Boolean(props.label),
  }
}

/**
 * 表单项的 aria 属性包（share getFormFieldAria 真源，端侧展平为 AXML
 * 可绑字段）：aria-required（必填）+ aria-invalid（校验失败）+
 * aria-describedby（指向错误文案元素，share getFormFieldErrorId 真源）。
 *
 * 【登记】share 约定 error 有值才输出 aria-invalid / aria-describedby，
 * 避免引用空提示元素；端侧错误元素 id 与 describedby 同源拼接。
 */
export interface LhFormItemAria {
  required: boolean
  invalid: boolean
  describedby: string
}

export function getFormItemAriaFields(
  props: LhFormItemProps,
  config: LhFormItemConfig,
  error: string,
): LhFormItemAria {
  const attrs = getFormFieldAria({
    prop: props.prop,
    error: error || undefined,
    required: isRequiredStar(props, getMergedRules(props, config)),
  })
  return {
    required: attrs['aria-required'] === true,
    invalid: attrs['aria-invalid'] === true,
    describedby: String(attrs['aria-describedby'] ?? ''),
  }
}

/** 错误文案元素 id（share getFormFieldErrorId 真源，与 aria-describedby 同源） */
export function getFormItemErrorId(prop: string): string {
  return getFormFieldErrorId(prop)
}
