/**
 * lh-input-number 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 InputNumber props 对齐：value / min / max / step /
 * precision / size / disabled / controls / placeholder；事件 input / change /
 * increase / decrease / focus / blur。
 * share 的 incrementValue / decrementValue / shouldDisableIncrement /
 * shouldDisableDecrement / getDisplayValue / clampValue 是行为真源。
 *
 * 【平台差异登记】
 * - 端上无键盘上下键与鼠标长按加速，步进只经 +/− 按钮（controls=true）触发。
 * - 输入键盘用 type="digit"（带小数点的数字键盘）；blur 时把越界值钳回
 *   [min, max]（clampValue 真源）。
 * - 步进按钮是 view 节点（非原生 button），share scss 的 :disabled 伪类在端上
 *   不命中 view：边界禁用态由 setData 预计算的标记在 ts 层拦截，视觉表现以
 *   支付宝开发者工具实测为准。
 * - placeholder 颜色经 placeholder-style 内联（AXML input 的 ::placeholder 不走
 *   页面 acss），颜色一律 var(--lh-*，fallback)。
 * - share 的无障碍属性包（getInputNumberAria）在 AXML 无法逐属性绑定，端上不
 *   落图（与 lh-alert 的 aria-role 登记同款简化），读屏语义留待真机实测。
 */
import {
  clampValue,
  decrementValue,
  getDisplayValue,
  incrementValue,
  shouldDisableDecrement,
  shouldDisableIncrement,
} from '@lh-ui/share/lib/core/input-number/logic'
import type { LhInputNumberState } from '@lh-ui/share/lib/core/input-number/types'
import { getLhConfig } from '../../config-provider/config'

/** 数字输入框组件的属性 */
export interface LhInputNumberProps {
  /** 当前值（null 表示空） */
  value: number | null
  /** 最小值 */
  min: number
  /** 最大值 */
  max: number
  /** 步长 */
  step: number
  /** 数值精度（小数位） */
  precision: number | undefined
  /** 尺寸 */
  size: string | undefined
  /** 是否禁用 */
  disabled: boolean
  /** 是否显示 +/− 控制按钮 */
  controls: boolean
  /** 占位文案 */
  placeholder: string
}

/** 默认值与 plus 的 withDefaults 对齐（min/max 取 ±Infinity） */
export const LH_INPUT_NUMBER_DEFAULTS: LhInputNumberProps = {
  value: null,
  min: -Infinity,
  max: Infinity,
  step: 1,
  precision: undefined,
  size: undefined,
  disabled: false,
  controls: true,
  placeholder: '',
}

/** change / increase / decrease 事件 detail 形态 */
export interface LhInputNumberEventDetail {
  value: number | null
}

/** size 优先级：props > ConfigProvider 全局 > medium */
function resolveSize(props: LhInputNumberProps): string {
  return props.size || getLhConfig().size || 'medium'
}

/** 端侧 props → share LhInputNumberState */
function toState(props: LhInputNumberProps): LhInputNumberState {
  return {
    value: props.value,
    min: props.min,
    max: props.max,
    step: props.step,
    disabled: props.disabled,
    size: resolveSize(props) as LhInputNumberState['size'],
    controls: props.controls,
    precision: props.precision,
    placeholder: props.placeholder,
  }
}

/**
 * 计算 class 列表
 *
 * share input-number core 无类名函数（core 只承载行为），修饰类按 share
 * styles/input-number 的 BEM 在端侧组装：lh-input-number / --small / --large /
 * --disabled（medium 为基础样式不产出修饰类）。
 */
export function getWrapperClasses(props: LhInputNumberProps): string[] {
  const size = resolveSize(props)
  return [
    'lh-input-number',
    ...(size === 'small' || size === 'large' ? [`lh-input-number--${size}`] : []),
    ...(props.disabled ? ['lh-input-number--disabled'] : []),
  ]
}

/** 减号按钮是否禁用（share shouldDisableDecrement 真源：禁用或已到 min） */
export function isDecreaseDisabled(props: LhInputNumberProps): boolean {
  return shouldDisableDecrement(toState(props))
}

/** 加号按钮是否禁用（share shouldDisableIncrement 真源：禁用或已到 max） */
export function isIncreaseDisabled(props: LhInputNumberProps): boolean {
  return shouldDisableIncrement(toState(props))
}

/** 输入框回显文本（share getDisplayValue 真源：null → 空串） */
export function getDisplayText(props: LhInputNumberProps): string {
  return getDisplayValue(props.value, props.placeholder)
}

/** 步进到下一个值（direction: 1 增 / -1 减，share increment/decrement 真源） */
export function stepInputNumberValue(props: LhInputNumberProps, direction: 1 | -1): number | null {
  const { min, max, step, precision } = props
  return direction > 0
    ? incrementValue(props.value, step, min, max, precision)
    : decrementValue(props.value, step, min, max, precision)
}

/** 输入框文本 → 数值：空串归 null，非有限数归 null（不污染下游） */
export function parseInputNumberText(raw: string): number | null {
  if (raw === '') return null
  const num = Number(raw)
  return Number.isFinite(num) ? num : null
}

/** blur 收敛：把落在 [min, max] 外的值钳回（share clampValue 真源） */
export function clampInputNumberValue(
  value: number | null,
  min: number,
  max: number,
): number | null {
  if (value === null) return null
  return clampValue(value, min, max)
}
