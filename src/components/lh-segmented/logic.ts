/**
 * lh-segmented 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Segmented props 对齐：modelValue / options /
 * disabled / block；事件 input（v-model 通路）/ change。share 的
 * normalizeSegmentedOptions（选项规范化）、isSegmentedDisabled（整组禁用判定）、
 * getSegmentedClassNames（类名）是真源。
 *
 * 【平台差异登记】
 * - 键盘方向键导航（roving tabindex）端上无键盘事件，不实现（uniapp 也仅
 *   H5 启用，MP 端守卫不进入导航分支）。
 * - share 样式的选项禁用外观走 `:disabled` 伪类（view 无此伪类），端上不补
 *   自造类名，禁用仅拦截点击（红线 2；与 lh-tabs 的禁用外观缺口同属登记的
 *   平台简化点）。
 * - 选中滑块为纯 CSS 过渡（share 的 --checked 修饰），模板不补滑块元素。
 */
import {
  getSegmentedClassNames,
  isSegmentedDisabled,
  normalizeSegmentedOptions,
} from '@lh-ui/share/lib/core/segmented/logic'
import type {
  LhSegmentedInput,
  LhSegmentedValue,
} from '@lh-ui/share/lib/core/segmented/types'

/** 分段控制器组件的属性 */
export interface LhSegmentedProps {
  /** 当前值（受控 v-model） */
  modelValue: LhSegmentedValue | undefined
  /** 选项（字符串快捷写法或 { label, value, disabled } 对象） */
  options: LhSegmentedInput[]
  /** 整组禁用 */
  disabled: boolean
  /** 撑满容器（选项平分宽度） */
  block: boolean
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_SEGMENTED_DEFAULTS: LhSegmentedProps = {
  modelValue: undefined,
  options: [] as LhSegmentedInput[],
  disabled: false,
  block: false,
}

/** 整组是否禁用（share isSegmentedDisabled 真源：组禁用或全部选项禁用） */
export function isGroupDisabled(props: LhSegmentedProps): boolean {
  return isSegmentedDisabled(normalizeSegmentedOptions(props.options), props.disabled)
}

/** 根 class 列表（share getSegmentedClassNames 真源：禁用 / 撑满修饰） */
export function getSegmentedClasses(props: LhSegmentedProps): string[] {
  return getSegmentedClassNames({ disabled: isGroupDisabled(props), block: props.block })
}

/**
 * 预计算选项视图（直接喂 setData）：
 * share normalizeSegmentedOptions 把字符串快捷写法规范化为
 * { label, value, disabled }，再追加选中态与拼接好的 class 字符串。
 */
export function buildSegmentedOptions(props: LhSegmentedProps): Array<{
  key: string
  label: string
  value: LhSegmentedValue
  disabled: boolean
  selected: boolean
  classes: string
}> {
  return normalizeSegmentedOptions(props.options).map((option) => {
    const selected = option.value === props.modelValue
    return {
      key: String(option.value),
      label: option.label,
      value: option.value,
      disabled: option.disabled,
      selected,
      classes: ['lh-segmented__option', selected && 'lh-segmented__option--checked']
        .filter(Boolean)
        .join(' '),
    }
  })
}

/**
 * 选中动作的目标值（纯判定）：
 * 整组禁用 / 选项禁用 / 已选中同值时返回 undefined 表示无动作。
 */
export function getNextSegmentedValue(
  props: LhSegmentedProps,
  value: LhSegmentedValue,
): LhSegmentedValue | undefined {
  if (isGroupDisabled(props)) return undefined
  const target = normalizeSegmentedOptions(props.options).find((option) => option.value === value)
  if (!target || target.disabled) return undefined
  if (target.value === props.modelValue) return undefined
  return target.value
}
