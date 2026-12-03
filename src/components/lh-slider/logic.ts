/**
 * lh-slider 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Slider props 对齐：value / min / max / step /
 * disabled / range / showInput / size / marks；事件 input / change。
 * share 的 getSliderClassNames（类名真源）、getInitialValue（初值收敛）、
 * getPositionFromValue / getValueFromPosition（百分比 ↔ 值）、buildMarksList
 * （刻度列表）是行为与样式真源。
 *
 * 【平台差异登记】
 * - 端上无键盘（getNextRangeValue 链路不落图）与鼠标，拖动经 touch 事件：
 *   onTouchStart 缓存轨道 boundingClientRect（createSelectorQuery），onTouchMove
 *   用缓存算百分比（避免每次 move 都异步测量），松手后失效。
 * - 无 DOM 尺寸的百分比到值换算：getValueFromPosition(pct, min, max, step)。
 * - 轨道 / 滑块 / 刻度结构完全对齐 share styles/slider 的 BEM；bar 与滑块的
 *   位置（left / width 百分比）是 share styles 不承载的运行时数据，走内联 style。
 * - marks 的键在小程序 properties 里是字符串，buildMarksList 内已 Number() 归一。
 * - vertical 纵向态 share state 未承载，端上同样不支持。
 */
import {
  buildMarksList,
  getInitialValue,
  getPositionFromValue,
  getSliderClassNames,
  getSliderThumbAria,
  getValueFromPosition,
} from '@lh-ui/share/lib/core/slider/logic'
import type { LhSliderState } from '@lh-ui/share/lib/core/slider/types'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 滑块组件的属性 */
export interface LhSliderProps {
  /** 当前值（range 时为 [起点, 终点]；null 收敛到 min） */
  value: number | [number, number] | null
  /** 最小值 */
  min: number
  /** 最大值 */
  max: number
  /** 步长 */
  step: number
  /** 是否禁用 */
  disabled: boolean
  /** 是否区间模式（双滑块） */
  range: boolean
  /** 是否在右侧显示当前值 */
  showInput: boolean
  /** 尺寸 */
  size: string | undefined
  /** 刻度：{ 数值: 文案 } */
  marks: Record<number, string> | undefined
}

/** 默认值与 plus 的 withDefaults 对齐 */
export const LH_SLIDER_DEFAULTS: LhSliderProps = {
  value: null,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  range: false,
  showInput: false,
  size: undefined,
  marks: undefined,
}

/** input / change 事件 detail 形态 */
export interface LhSliderEventDetail {
  value: number | [number, number]
}

/** size 优先级：props > ConfigProvider 全局 > medium */
function resolveSize(props: LhSliderProps): string {
  return props.size || getLhConfig().size || 'medium'
}

/** 端侧 props → share LhSliderState */
function toState(props: LhSliderProps): LhSliderState {
  return {
    value: props.value,
    min: props.min,
    max: props.max,
    step: props.step,
    disabled: props.disabled,
    range: props.range,
    showInput: props.showInput,
    size: resolveSize(props) as LhSliderState['size'],
    marks: props.marks,
  }
}

/** 类名列表（share getSliderClassNames 真源） */
export function getSliderClasses(props: LhSliderProps): string[] {
  return getSliderClassNames(toState(props))
}

/** 当前收敛值（share getInitialValue 真源：钳制到 [min, max]，range 兜底两端） */
export function getCurrentValue(props: LhSliderProps): number | [number, number] {
  return getInitialValue(toState(props))
}

/** 滑块位置百分比（share getPositionFromValue 真源）：range 返回两端，单值返回单元素数组 */
export function getThumbPercents(props: LhSliderProps): number[] {
  const value = getCurrentValue(props)
  if (props.range) {
    const [start, end] = value as [number, number]
    return [
      getPositionFromValue(start, props.min, props.max),
      getPositionFromValue(end, props.min, props.max),
    ]
  }
  return [getPositionFromValue(value as number, props.min, props.max)]
}

/** 填充条内联样式（left / width 百分比，range 时取两端差值） */
export function getSliderBarStyleText(props: LhSliderProps): string {
  const percents = getThumbPercents(props)
  const left = percents.length === 2 ? Math.min(percents[0], percents[1]) : 0
  const width =
    percents.length === 2 ? Math.abs(percents[1] - percents[0]) : percents[0]
  return styleToString({
    left: `${(left * 100).toFixed(2)}%`,
    width: `${(width * 100).toFixed(2)}%`,
  })
}

/** 滑块内联样式（left 百分比；垂直居中与放大点走 scss 预设） */
export function getSliderThumbStyleTexts(props: LhSliderProps): string[] {
  return getThumbPercents(props).map(
    (pct) => `left: ${(pct * 100).toFixed(2)}%;`,
  )
}

/**
 * 触摸百分比 → 值（share getValueFromPosition 真源：先换算再 snap 到 step）
 *
 * @param pct 触摸点相对轨道的百分比（0~1，越界由 share clamp 收敛）
 */
export function getSliderValueFromPercent(props: LhSliderProps, pct: number): number {
  return getValueFromPosition(pct, props.min, props.max, props.step)
}

/**
 * 区间模式写入：dragThumb 决定改哪一端，另一端不动，结果保持起点 ≤ 终点。
 *
 * @param raw 新值（已 snap）
 * @param dragThumb 'start' 起点滑块 / 'end' 终点滑块
 */
export function applyRangeValue(
  props: LhSliderProps,
  raw: number,
  dragThumb: 'start' | 'end',
): [number, number] {
  const current = getCurrentValue(props) as [number, number]
  return dragThumb === 'start'
    ? [Math.min(raw, current[1]), current[1]]
    : [current[0], Math.max(raw, current[0])]
}

/**
 * 预计算刻度渲染视图（share buildMarksList 真源 + 百分比定位内联样式）
 */
export function buildSliderMarksView(props: LhSliderProps): Array<{
  key: string
  label: string
  style: string
}> {
  return buildMarksList(props.marks).map((mark) => ({
    key: String(mark.value),
    label: mark.label,
    style: styleToString({
      left: `${(getPositionFromValue(mark.value, props.min, props.max) * 100).toFixed(2)}%`,
    }),
  }))
}

/** 右侧数值展示文本（showInput）：range 为「a - b」 */
export function getSliderDisplayText(props: LhSliderProps): string {
  const value = getCurrentValue(props)
  if (props.range) {
    const [start, end] = value as [number, number]
    return `${start} - ${end}`
  }
  return String(value as number)
}

/**
 * 滑块 aria 属性包（share getSliderThumbAria 真源展平，落在组件根节点）
 *
 * role="slider" + aria-valuenow/min/max；aria-valuetext 复用右侧数值文本
 * （range 为「a - b」，优先于 valuenow 播报）。valueNow 取当前收敛值
 * （share getInitialValue 真源；range 取起点滑块）。
 * 【登记】range 第二滑块不单独落 aria（根节点 valuetext 已播报区间）；
 * vertical 端上不支持（share 的 aria-orientation 不输出，同平台差异登记）。
 */
export interface LhSliderAria {
  role: string
  valueNow: number
  valueMin: number
  valueMax: number
  disabled: boolean
  valueText: string
}

export function getSliderAriaAttrs(props: LhSliderProps): LhSliderAria {
  const current = getCurrentValue(props)
  const valueNow = props.range ? (current as [number, number])[0] : (current as number)
  const aria = getSliderThumbAria({
    value: valueNow,
    min: props.min,
    max: props.max,
    disabled: props.disabled,
    ariaValueText: getSliderDisplayText(props),
  })
  return {
    role: String(aria.role ?? 'slider'),
    valueNow: Number(aria['aria-valuenow']),
    valueMin: Number(aria['aria-valuemin']),
    valueMax: Number(aria['aria-valuemax']),
    disabled: aria['aria-disabled'] === true,
    valueText: String(aria['aria-valuetext'] ?? ''),
  }
}
