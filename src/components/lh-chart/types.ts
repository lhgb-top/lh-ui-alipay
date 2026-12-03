/**
 * lh-chart 属性与事件的对外类型（消费 share core chart 契约）
 */
export type {
  LhChartGeometry,
  LhChartHit,
  LhChartLegendItem,
  LhChartProps,
  LhChartSelectDetail,
  LhChartTooltipRow,
  LhChartTooltipState,
  LhChartViewState,
} from './logic'
export {
  applyChartHidden,
  buildChartGeometry,
  buildChartLayout,
  buildChartViewState,
  completeProbeColors,
  getChartAriaLabel,
  getChartEmptyText,
  hitTestChart,
  hitToSelectDetail,
  hitToTooltip,
  LH_CHART_DEFAULTS,
  LH_CHART_FALLBACK_COLORS,
  LH_CHART_PROBE_TOKENS,
  LH_CHART_TOOLTIP_HIDDEN,
  normalizeChartType,
  resolveCanvasColor,
  resolveChartLabels,
} from './logic'
export type { LhChartCanvasTheme, LhChartDrawOpts } from './render'
export { buildCanvasTheme, drawChartScene } from './render'
