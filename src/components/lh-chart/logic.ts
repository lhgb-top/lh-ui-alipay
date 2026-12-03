/**
 * lh-chart 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】share `core/chart` 是跨端真源：归一化 / nice 刻度 / 几何 / 命中检测 /
 * 格式化全在其 logic.ts。本层只做三件事：① 消费端 props → 视图状态（图例 /
 * 空态 / 类名）；② 组件层布局换算（canvas 逻辑像素 → LhChartLayout）；③
 * canvas 颜色解析（几何体里的 `var(--lh-chart-series-N)` token 字符串经探针
 * 计算样式映射为具体颜色，失败回退同源色板）。
 *
 * 【pie 语义】扇区取首个可视系列的 data，labels 即扇区标签——因此 pie 的
 * 图例项是**扇区**（labels）而非系列，与 bar/line 的系列图例语义区分。
 *
 * 【端内降级】小程序模板不支持 SVG（share chart styles 的 SVG 形态面向
 * web 端），本端用 `<canvas type="2d">` 消费同一份几何数据（path 字符串
 * 由 render.ts 解析直绘，不依赖 Path2D，见 render.ts 平台差异登记）；
 * --lh-chart-bar-radius 柱体圆角令牌 v1 不参与 canvas 绘制（canvas
 * roundRect 基础库支持度未实测），柱体直角渲染。
 */
import {
  formatChartValue,
  getAreaGeometry,
  getBarGeometry,
  getChartClassNames,
  getLineGeometry,
  getPieGeometry,
  getStackedAreaGeometry,
  getStackedBarGeometry,
  hitTestBar,
  hitTestLine,
  hitTestPie,
  isChartEmpty,
  normalizeSeries,
  resolveSeriesColor,
  LH_CHART_DONUT_INNER_RATIO,
} from '@lh-ui/share/lib/core/chart/logic'
import { LH_CHART_TYPE_CONST } from '@lh-ui/share/lib/core/chart/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type {
  LhAreaGeometry,
  LhBarItem,
  LhBarGeometry,
  LhChartData,
  LhChartLayout,
  LhChartNormalizedSeries,
  LhChartType,
  LhLineGeometry,
  LhLinePoint,
  LhPieGeometry,
  LhPieSlice,
} from '@lh-ui/share/lib/core/chart/types'

/** 组件 properties 键（kebab 直传 logic 层，过 normalizePropsKeys 后形态） */
export interface LhChartProps {
  /** 图表类型（bar 柱状 / line 折线 / pie 饼图） */
  type: LhChartType
  /** 数据（labels 类目标签 + series 数据序列） */
  data: LhChartData
  /** 画布高度（px，宽度跟随容器 100%） */
  height: number
  /** 入场动画（canvas requestAnimationFrame 驱动） */
  animated: boolean
  /** 显示图例（可点击切换系列 / 扇区显隐） */
  showLegend: boolean
  /** 触摸 tooltip */
  showTooltip: boolean
  /** line：折线平滑（单调三次贝塞尔） */
  smooth: boolean
  /** bar / area：堆叠形态（负值按 0 计入堆叠，需正负对比请用分组形态） */
  stack: boolean
  /** pie：内半径比例（0 实心；donut 类型缺省 0.6，与本属性就低） */
  innerRadius: number
  /** 空数据态文案（空串走语言包 chart.empty 兜底） */
  emptyText: string
}

/** 默认值（properties 与单测的对齐基准） */
export const LH_CHART_DEFAULTS: LhChartProps = {
  type: 'line',
  data: { series: [] },
  height: 320,
  animated: true,
  showLegend: true,
  showTooltip: true,
  smooth: false,
  stack: false,
  innerRadius: 0,
  emptyText: '',
}

/** canvas 探针解析失败时的回退色板（与 styles/theme/common/variables.scss 的
 *  $lh-chart-series-N 同源，wxapp M-w12 登记；改令牌须双向同步） */
export const LH_CHART_FALLBACK_COLORS: {
  series: string[]
  axis: string
  grid: string
  bg: string
} = {
  series: ['#2B4C7C', '#5B8C5A', '#C4A35A', '#B23A3A', '#7A6AA8', '#6E96A8'],
  axis: '#8A8A8A',
  grid: '#EEE9E2',
  bg: '#FAF6F0',
}

/** 图例项视图形态 */
export interface LhChartLegendItem {
  /** 图例语义索引：bar/line 为系列序号，pie 为扇区（label）序号 */
  index: number
  /** 名称：系列名（bar/line）或类目标签（pie） */
  name: string
  /** 颜色（var(--lh-chart-series-N) token 字符串或自定义色，axml 直接消费） */
  color: string
  /** 是否被图例点击隐藏 */
  hidden: boolean
}

/** 视图状态（setData 载荷） */
export interface LhChartViewState {
  classes: string[]
  legend: LhChartLegendItem[]
  empty: boolean
  emptyText: string
  canvasHeight: number
}

/** tooltip 单行 */
export interface LhChartTooltipRow {
  name: string
  value: string
  color: string
}

/** tooltip 视图状态 */
export interface LhChartTooltipState {
  visible: boolean
  /** 相对画布容器左上角的 px 定位 */
  left: number
  top: number
  /** 靠近画布顶部时翻转到下方，避免溢出 */
  below: boolean
  title: string
  rows: LhChartTooltipRow[]
}

/** 初始 tooltip 状态（hidden） */
export const LH_CHART_TOOLTIP_HIDDEN: LhChartTooltipState = {
  visible: false,
  left: 0,
  top: 0,
  below: false,
  title: '',
  rows: [],
}

/** 类型守卫：非法 type 值回退 line */
export function normalizeChartType(type: unknown): LhChartType {
  return LH_CHART_TYPE_CONST.includes(type as LhChartType) ? (type as LhChartType) : 'line'
}

/** labels 缺失时按最长数据序列生成索引兜底（'1'/'2'/…） */
export function resolveChartLabels(data: LhChartData | null | undefined): string[] {
  if (Array.isArray(data?.labels) && data!.labels!.length > 0) {
    return data!.labels!.slice()
  }
  const series = data?.series ?? []
  const maxLen = series.reduce((acc, s) => Math.max(acc, s?.data?.length ?? 0), 0)
  return Array.from({ length: maxLen }, (_, i) => String(i + 1))
}

/** 空数据态文案：props.emptyText 优先，语言包 chart.empty 兜底（红线 1：文案不持副本） */
export function getChartEmptyText(props: LhChartProps): string {
  return props.emptyText || lhlocale.t('chart.empty', '暂无数据')
}

/** 画布 aria 标签（语言包 chart.ariaLabel 兜底） */
export function getChartAriaLabel(): string {
  return lhlocale.t('chart.ariaLabel', '统计图')
}

/**
 * 构建视图状态（attached / observers 复用）
 *
 * @param hidden 图例隐藏集合：bar/line 为系列序号，pie 为扇区序号
 */
export function buildChartViewState(
  props: LhChartProps,
  hidden: number[] = [],
): LhChartViewState {
  const type = normalizeChartType(props.type)
  const data = props.data ?? { series: [] }
  const labels = resolveChartLabels(data)
  const normalized = normalizeSeries(data.series ?? [], labels.length)

  let legend: LhChartLegendItem[]
  let empty: boolean
  if (type === 'pie' || type === 'donut') {
    // pie / donut 图例 = 扇区（首个系列的 data 与 labels 一一对应）
    const first = normalized[0]
    const sliceData = first?.data ?? []
    legend = sliceData.map((_, i) => ({
      index: i,
      name: labels[i] ?? String(i + 1),
      color: first ? resolveSeriesColor(first, i) : '',
      hidden: hidden.includes(i),
    }))
    const visibleValues = sliceData.filter((_, i) => !hidden.includes(i))
    // pie/donut：全零 / 全隐 → 扇区构不成，判空走占位（line/bar 全零仍是可绘的平线）
    empty =
      isChartEmpty(labels, data.series ?? []) || visibleValues.every((v) => v <= 0)
  } else {
    legend = normalized.map((s, i) => ({
      index: i,
      name: s.name,
      color: resolveSeriesColor(s, i),
      hidden: hidden.includes(i),
    }))
    empty =
      isChartEmpty(labels, data.series ?? []) ||
      (hidden.length > 0 && normalized.length > 0 && normalized.every((_, i) => hidden.includes(i)))
  }

  const classes = getChartClassNames({
    type,
    animated: props.animated,
    empty,
  })

  return {
    classes,
    legend,
    empty,
    emptyText: props.emptyText,
    canvasHeight: props.height,
  }
}

/** 分图型默认绘图区内边距（bar/line/area 留 y 轴标签与 x 轴标签空间；pie 居中） */
export function buildChartLayout(type: LhChartType, width: number, height: number): LhChartLayout {
  if (type === 'pie' || type === 'donut') {
    return { width, height, padding: { top: 8, right: 8, bottom: 8, left: 8 } }
  }
  return { width, height, padding: { top: 16, right: 12, bottom: 24, left: 40 } }
}

/** 图例隐藏后的可视数据集（pie/donut 隐藏=对应扇区置 0，bar/line/area 隐藏=剔除系列） */
export function applyChartHidden(
  type: LhChartType,
  normalized: LhChartNormalizedSeries[],
  hidden: number[],
): LhChartNormalizedSeries[] {
  if (hidden.length === 0) return normalized
  if (type === 'pie' || type === 'donut') {
    return normalized.map((s, i) =>
      i === 0 ? { ...s, data: s.data.map((v, j) => (hidden.includes(j) ? 0 : v)) } : s,
    )
  }
  return normalized.filter((_, i) => !hidden.includes(i))
}

/** 几何体联合（按 type 分发构建） */
export type LhChartGeometry = LhBarGeometry | LhLineGeometry | LhAreaGeometry | LhPieGeometry

/** 分发构建几何体（单测直接消费；重载按 type 精确收窄返回类型） */
export function buildChartGeometry(
  type: 'bar',
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts?: { smooth?: boolean; stack?: boolean; innerRadius?: number },
): LhBarGeometry
export function buildChartGeometry(
  type: 'line',
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts?: { smooth?: boolean; stack?: boolean; innerRadius?: number },
): LhLineGeometry
export function buildChartGeometry(
  type: 'area',
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts?: { smooth?: boolean; stack?: boolean; innerRadius?: number },
): LhAreaGeometry
export function buildChartGeometry(
  type: 'pie' | 'donut',
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts?: { smooth?: boolean; stack?: boolean; innerRadius?: number },
): LhPieGeometry
export function buildChartGeometry(
  type: LhChartType,
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts?: { smooth?: boolean; stack?: boolean; innerRadius?: number },
): LhChartGeometry
export function buildChartGeometry(
  type: LhChartType,
  labels: string[],
  series: LhChartNormalizedSeries[],
  layout: LhChartLayout,
  opts: { smooth?: boolean; stack?: boolean; innerRadius?: number } = {},
): LhChartGeometry {
  if (type === 'bar') {
    return opts.stack
      ? getStackedBarGeometry(labels, series, layout)
      : getBarGeometry(labels, series, layout)
  }
  if (type === 'pie' || type === 'donut') {
    const inner =
      typeof opts.innerRadius === 'number' && opts.innerRadius > 0
        ? opts.innerRadius
        : type === 'donut'
          ? LH_CHART_DONUT_INNER_RATIO
          : 0
    return getPieGeometry(labels, series, layout, { innerRadius: inner })
  }
  if (type === 'area') {
    return opts.stack
      ? getStackedAreaGeometry(labels, series, layout, { smooth: opts.smooth })
      : getAreaGeometry(labels, series, layout, { smooth: opts.smooth })
  }
  return getLineGeometry(labels, series, layout, { smooth: opts.smooth ?? false })
}

/** 命中结果（携带 kind 以区分 tooltip 回填口径） */
export type LhChartHit =
  | { kind: 'bar'; item: LhBarItem }
  | { kind: 'line'; point: LhLinePoint }
  | { kind: 'pie'; slice: LhPieSlice }

/** 分发命中检测 */
export function hitTestChart(
  type: LhChartType,
  geom: LhChartGeometry,
  x: number,
  y: number,
): LhChartHit | null {
  if (type === 'bar') {
    const item = hitTestBar(geom as LhBarGeometry, x, y)
    return item ? { kind: 'bar', item } : null
  }
  if (type === 'pie' || type === 'donut') {
    const slice = hitTestPie(geom as LhPieGeometry, x, y)
    return slice ? { kind: 'pie', slice } : null
  }
  const point = hitTestLine(geom as LhLineGeometry, x, y)
  return point ? { kind: 'line', point } : null
}

/** 触发 select 事件的 detail 形态 */
export interface LhChartSelectDetail {
  /** 类目（pie 为扇区标签） */
  label: string
  /** 系列名（line 十字线口径为空串，多系列值见 tooltip） */
  seriesName: string
  /** 原始数值 */
  value: number
  /** 画布坐标（相对画布容器左上角） */
  x: number
  y: number
}

/** 命中结果 → select 事件 detail */
export function hitToSelectDetail(hit: LhChartHit): LhChartSelectDetail {
  if (hit.kind === 'bar') {
    return {
      label: hit.item.label,
      seriesName: hit.item.seriesName,
      value: hit.item.value,
      x: hit.item.centerX,
      y: hit.item.y,
    }
  }
  if (hit.kind === 'line') {
    return {
      label: hit.point.label,
      seriesName: '',
      value: hit.point.value,
      x: hit.point.x,
      y: hit.point.y,
    }
  }
  return {
    label: hit.slice.label,
    seriesName: '',
    value: hit.slice.value,
    x: hit.slice.centerX,
    y: hit.slice.centerY,
  }
}

/** 命中结果 → tooltip 视图状态（line 为十字线口径：该类目全部系列） */
export function hitToTooltip(
  hit: LhChartHit,
  type: LhChartType,
  geom: LhChartGeometry,
): LhChartTooltipState {
  if (hit.kind === 'bar') {
    return {
      visible: true,
      left: hit.item.centerX,
      top: hit.item.y,
      below: hit.item.y < 56,
      title: hit.item.label,
      rows: [
        {
          name: hit.item.seriesName,
          value: formatChartValue(hit.item.value),
          color: hit.item.color,
        },
      ],
    }
  }
  if (hit.kind === 'line') {
    const lineGeom = geom as LhLineGeometry
    return {
      visible: true,
      left: hit.point.x,
      top: hit.point.y,
      below: hit.point.y < 56,
      title: hit.point.label,
      rows: lineGeom.items.map((item) => ({
        name: item.seriesName,
        value: formatChartValue(item.points[hit.point.labelIndex]?.value ?? 0),
        color: item.color,
      })),
    }
  }
  const percent = Math.round(hit.slice.ratio * 100)
  return {
    visible: true,
    left: hit.slice.centerX,
    top: hit.slice.centerY,
    below: hit.slice.centerY < 56,
    title: hit.slice.label,
    rows: [
      {
        name: hit.slice.label,
        value: `${formatChartValue(hit.slice.value)} · ${percent}%`,
        color: hit.slice.color,
      },
    ],
  }
}

/** 探针 token 名（与 axml 探针视图顺序一一对应） */
export const LH_CHART_PROBE_TOKENS = [
  '--lh-chart-series-1',
  '--lh-chart-series-2',
  '--lh-chart-series-3',
  '--lh-chart-series-4',
  '--lh-chart-series-5',
  '--lh-chart-series-6',
  '--lh-chart-axis-color',
  '--lh-chart-grid-color',
  '--lh-bg-color',
] as const

/** 探针 token → 回退色（LH_CHART_PROBE_TOKENS 同序） */
const PROBE_FALLBACKS: Record<string, string> = {
  '--lh-chart-series-1': LH_CHART_FALLBACK_COLORS.series[0],
  '--lh-chart-series-2': LH_CHART_FALLBACK_COLORS.series[1],
  '--lh-chart-series-3': LH_CHART_FALLBACK_COLORS.series[2],
  '--lh-chart-series-4': LH_CHART_FALLBACK_COLORS.series[3],
  '--lh-chart-series-5': LH_CHART_FALLBACK_COLORS.series[4],
  '--lh-chart-series-6': LH_CHART_FALLBACK_COLORS.series[5],
  '--lh-chart-axis-color': LH_CHART_FALLBACK_COLORS.axis,
  '--lh-chart-grid-color': LH_CHART_FALLBACK_COLORS.grid,
  '--lh-bg-color': LH_CHART_FALLBACK_COLORS.bg,
}

/** 探针结果 → 回退补全（缺键填回退色，供 canvas 绘制消费） */
export function completeProbeColors(
  probeColors: Record<string, string>,
): Record<string, string> {
  return LH_CHART_PROBE_TOKENS.reduce<Record<string, string>>((acc, token) => {
    const value = probeColors[token]
    acc[token] = typeof value === 'string' && value ? value : PROBE_FALLBACKS[token]
    return acc
  }, {})
}

/**
 * canvas 颜色解析：几何体 color 字段为 `var(--lh-chart-series-N)` token 字符串
 * （axml 直接消费；canvas 不能），按探针计算样式结果映射为具体颜色；未命中
 * 回退同源色板
 */
export function resolveCanvasColor(
  color: string,
  probeColors: Record<string, string>,
): string {
  if (typeof color !== 'string' || !color.startsWith('var(')) return color
  const close = color.indexOf(')')
  const token = color.slice(4, close === -1 ? undefined : close).trim()
  return probeColors[token] || PROBE_FALLBACKS[token] || color
}
