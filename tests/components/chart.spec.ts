/**
 * lh-chart 逻辑层 + canvas 绘制层单测（share core chart 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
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
  normalizeChartType,
  resolveCanvasColor,
  resolveChartLabels,
  type LhChartProps,
} from '../../src/components/lh-chart/logic'
import { buildCanvasTheme, drawChartScene } from '../../src/components/lh-chart/render'
import type { LhChartNormalizedSeries } from '@lh-ui/share/lib/core/chart/types'

const base: LhChartProps = { ...LH_CHART_DEFAULTS }

const lineData: LhChartProps['data'] = {
  labels: ['一月', '二月', '三月'],
  series: [
    { name: '营收', data: [10, 20, 30] },
    { name: '支出', data: [5, 8, 12] },
  ],
}

const lineNormalized: LhChartNormalizedSeries[] = [
  { name: '营收', data: [10, 20, 30] },
]

describe('lh-chart logic', () => {
  it('默认值与 LH_CHART_DEFAULTS 一致（properties 与单测的对齐基准）', () => {
    expect(LH_CHART_DEFAULTS.type).toBe('line')
    expect(LH_CHART_DEFAULTS.height).toBe(320)
    expect(LH_CHART_DEFAULTS.animated).toBe(true)
    expect(LH_CHART_DEFAULTS.showLegend).toBe(true)
    expect(LH_CHART_DEFAULTS.showTooltip).toBe(true)
    expect(LH_CHART_DEFAULTS.stack).toBe(false)
    expect(LH_CHART_DEFAULTS.innerRadius).toBe(0)
  })

  it('type 归一：非法值回退 line', () => {
    expect(normalizeChartType('bar')).toBe('bar')
    expect(normalizeChartType('donut')).toBe('donut')
    expect(normalizeChartType('xxx')).toBe('line')
    expect(normalizeChartType(undefined)).toBe('line')
  })

  it('labels 兜底：缺失时按最长序列生成索引', () => {
    expect(resolveChartLabels(lineData)).toEqual(['一月', '二月', '三月'])
    expect(resolveChartLabels({ series: [{ name: 'a', data: [1, 2, 3, 4] }] })).toEqual([
      '1',
      '2',
      '3',
      '4',
    ])
    expect(resolveChartLabels(null)).toEqual([])
  })

  it('文案：props.emptyText 优先，语言包 chart.empty / chart.ariaLabel 兜底', () => {
    expect(getChartEmptyText(base)).toBe('暂无数据')
    expect(getChartEmptyText({ ...base, emptyText: '没数据' })).toBe('没数据')
    expect(getChartAriaLabel()).toBe('统计图')
  })

  it('视图状态：图例 / 空态 / 类名（bar 系列图例；pie 扇区图例语义）', () => {
    const lineView = buildChartViewState({ ...base, data: lineData })
    expect(lineView.empty).toBe(false)
    expect(lineView.legend).toHaveLength(2)
    expect(lineView.legend[0].name).toBe('营收')
    expect(lineView.classes).toContain('lh-chart--line')

    const pieView = buildChartViewState({
      ...base,
      type: 'pie',
      data: { labels: ['华东', '华北'], series: [{ name: '占比', data: [6, 4] }] },
    })
    // pie 图例是扇区（labels）而非系列
    expect(pieView.legend.map((item) => item.name)).toEqual(['华东', '华北'])

    const emptyView = buildChartViewState(base)
    expect(emptyView.empty).toBe(true)
    expect(emptyView.classes).toContain('lh-chart--empty')
  })

  it('图例隐藏：bar/line 剔除系列，pie 置 0 扇区', () => {
    const normalized: LhChartNormalizedSeries[] = [
      { name: 'a', data: [1, 2] },
      { name: 'b', data: [2, 3] },
    ]
    expect(applyChartHidden('bar', normalized, [])).toHaveLength(2)
    expect(applyChartHidden('bar', normalized, [0])).toHaveLength(1)
    const pieHidden = applyChartHidden('pie', [{ name: 's', data: [3, 4, 5] }], [1])
    expect(pieHidden[0].data[1]).toBe(0)
  })

  it('布局内边距：pie 居中 / 笛卡尔留标签空间', () => {
    expect(buildChartLayout('pie', 320, 240).padding.left).toBe(8)
    expect(buildChartLayout('line', 320, 240).padding.left).toBe(40)
  })

  it('几何构建：line 分发产出 path 字符串（render 层解析直绘）', () => {
    const layout = buildChartLayout('line', 320, 240)
    const geom = buildChartGeometry('line', ['a', 'b', 'c'], lineNormalized, layout)
    expect(geom.items).toHaveLength(1)
    expect(geom.items[0].path).toContain('M ')
    expect(geom.items[0].pathLength).toBeGreaterThan(0)
  })

  it('命中检测 + tooltip + select detail（share hitTest* 真源分发）', () => {
    const layout = buildChartLayout('bar', 320, 240)
    const geom = buildChartGeometry('bar', ['a', 'b'], [{ name: 's', data: [10, 20] }], layout)
    const first = geom.items[0]
    const hit = hitTestChart('bar', geom, first.x + first.width / 2, first.y + 2)
    expect(hit?.kind).toBe('bar')
    if (hit?.kind === 'bar') {
      const detail = hitToSelectDetail(hit)
      expect(detail.label).toBe(first.label)
      expect(detail.value).toBe(first.value)
      const tooltip = hitToTooltip(hit, 'bar', geom)
      expect(tooltip.visible).toBe(true)
      expect(tooltip.rows[0].name).toBe('s')
      expect(tooltip.rows[0].color).toBe(first.color)
    }
    expect(hitTestChart('bar', geom, -999, -999)).toBeNull()
  })

  it('探针回退补全 + canvas 颜色解析（token → 探针色 / 回退色板）', () => {
    const colors = completeProbeColors({})
    expect(colors['--lh-chart-series-1']).toBe(LH_CHART_FALLBACK_COLORS.series[0])
    expect(colors['--lh-bg-color']).toBe(LH_CHART_FALLBACK_COLORS.bg)
    expect(completeProbeColors({ '--lh-chart-series-1': '#123456' })['--lh-chart-series-1']).toBe('#123456')
    expect(resolveCanvasColor('#ABCDEF', colors)).toBe('#ABCDEF')
    expect(resolveCanvasColor('var(--lh-chart-series-1)', colors)).toBe(
      LH_CHART_FALLBACK_COLORS.series[0],
    )
    // 未登记 token（series-9 不在探针表）：原样透传（render 层另有回退链）
    expect(resolveCanvasColor('var(--lh-chart-series-9)', colors)).toBe('var(--lh-chart-series-9)')
  })
})

describe('lh-chart render（mock ctx）', () => {
  /** 记录调用的 mock canvas 2d 上下文 */
  function createMockCtx() {
    const calls: string[] = []
    const record = (name: string) => () => calls.push(name)
    const ctx: Record<string, unknown> = {
      clearRect: record('clearRect'),
      beginPath: record('beginPath'),
      closePath: record('closePath'),
      moveTo: record('moveTo'),
      lineTo: record('lineTo'),
      bezierCurveTo: record('bezierCurveTo'),
      arc: record('arc'),
      rect: record('rect'),
      fill: record('fill'),
      stroke: record('stroke'),
      fillText: record('fillText'),
      setLineDash: record('setLineDash'),
    }
    return { ctx, calls }
  }

  it('主题重建：探针缺键走回退色板', () => {
    const theme = buildCanvasTheme({ '--lh-chart-series-1': '#112233' }, LH_CHART_FALLBACK_COLORS)
    expect(theme.palette[0]).toBe('#112233')
    expect(theme.palette[1]).toBe(LH_CHART_FALLBACK_COLORS.series[1])
    expect(theme.axis).toBe(LH_CHART_FALLBACK_COLORS.axis)
  })

  it('bar：坐标轴文字 + 柱形矩形直绘（0 基线生长由 progress 锚定）', () => {
    const layout = buildChartLayout('bar', 320, 240)
    const geom = buildChartGeometry('bar', ['a', 'b'], [{ name: 's', data: [10, 20] }], layout)
    const { ctx, calls } = createMockCtx()
    drawChartScene(ctx as never, 'bar', geom, layout, ['a', 'b'], buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: {},
      progress: 1,
    })
    expect(calls).toContain('clearRect')
    expect(calls).toContain('fillText')
    expect(calls).toContain('rect')
    expect(calls).toContain('fill')
  })

  it('line：路径解析直绘（moveTo / bezierCurveTo）+ setLineDash 动画 + 数据点', () => {
    const layout = buildChartLayout('line', 320, 240)
    const geom = buildChartGeometry('line', ['a', 'b', 'c'], lineNormalized, layout, { smooth: true })
    const { ctx, calls } = createMockCtx()
    drawChartScene(ctx as never, 'line', geom as never, layout, ['a', 'b', 'c'], buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: {},
      progress: 0.5,
    })
    expect(calls).toContain('moveTo')
    expect(calls).toContain('bezierCurveTo')
    expect(calls).toContain('setLineDash')
    expect(calls).toContain('stroke')
    expect(calls).toContain('arc')
  })

  it('pie：角度扫描直绘（arc + closePath）+ 底色分隔缝描边', () => {
    const layout = buildChartLayout('pie', 320, 240)
    const geom = buildChartGeometry('pie', ['a', 'b'], [{ name: 's', data: [3, 1] }], layout)
    const { ctx, calls } = createMockCtx()
    drawChartScene(ctx as never, 'pie', geom, layout, ['a', 'b'], buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: {},
      progress: 1,
    })
    expect(calls).toContain('arc')
    expect(calls).toContain('closePath')
    expect(calls).toContain('fill')
  })

  it('SVG path 解析：M/L/h/v/C/Z 指令子集直绘（share 几何体 + 本层柱形矩形路径）', () => {
    const layout = buildChartLayout('line', 320, 240)
    const geom = buildChartGeometry('line', ['a', 'b'], [{ name: 's', data: [10, 20] }], layout)
    const { ctx, calls } = createMockCtx()
    drawChartScene(ctx as never, 'line', geom as never, layout, ['a', 'b'], buildCanvasTheme({}, LH_CHART_FALLBACK_COLORS), {
      probeColors: {},
      progress: 1,
    })
    // 折线 path 以 M 开头、L 连接（非平滑）
    expect(calls).toContain('moveTo')
    expect(calls).toContain('lineTo')
    expect(calls).toContain('stroke')
  })
})
