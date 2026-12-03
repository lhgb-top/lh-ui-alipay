/**
 * lh-chart —— 支付宝小程序原生统计图（bar 柱状 / line 折线 / pie 饼图）
 *
 * 【契约】props 与各端对齐：type / data / height / animated / show-legend /
 * show-tooltip / smooth / stack / inner-radius / empty-text；事件 select。
 * 结构：图例（view，可点击切换系列/扇区显隐）+ canvas[type=2d] 画布 +
 * 触摸 tooltip（view 浮层，canvas 只做 hit-test）+ 空数据态。
 * 几何 / 刻度 / 命中检测 / 格式化全部走 share `core/chart` 纯函数；canvas
 * 绘制见 render.ts；视图状态换算见 logic.ts。
 *
 * 【canvas 与红线】颜色不硬编码：几何体里的 `var(--lh-chart-series-N)` token
 * 字符串在 axml 直接消费（ACSS 级联自动跟随明暗主题），canvas 绘制前经
 * 探针 view 的计算样式解析为具体颜色（SelectorQuery computedStyle），
 * 解析失败回退与令牌同源的 LH_CHART_FALLBACK_COLORS。探针 API 支持度列为
 * R3 真机验证项（支付宝开发者工具实测后回填）。
 *
 * 【平台差异登记】移植自 wxapp lh-chart（2026-11-14），差异：
 * - canvas 2d 节点获取：SelectorQuery `.fields({ node: true, size: true })`
 *   （支付宝基础库对 canvas type=2d 的 node 通路，支持度以开发者工具实测
 *   为准 R3）；DPR 取 `my.getSystemInfoSync().pixelRatio`（wxapp 为
 *   wx.getWindowInfo 优先 + getSystemInfoSync 兜底）。
 * - Path2D 不使用（支付宝 canvas 2d 上下文支持度未实测，R3）：几何 path
 *   字符串由 render.ts 的 tracePath 解析成 ctx 指令直绘（见 render.ts 登记）。
 * - wx.nextTick → `setTimeout(fn, 0)`（支付宝无 nextTick 全局 API；
 *   setData 回调仍用于「渲染后度量」语义）。
 * - 入场动画 requestAnimationFrame：canvas 节点 API（支付宝 canvas 2d
 *   node 同名支持）；节点不支持时降级 setTimeout 16ms 驱动。
 * - 语言包文案：attached 时经 lhlocale.t 取值（本仓无 wxapp 的
 *   onLhLocaleChange 订阅通路，语言变更后重进页面生效——登记差异）。
 * - 触摸坐标优先取 canvas 事件特有的相对画布 x/y，回退 clientX 减画布
 *   矩形（支付宝 canvas 触摸事件 touches 携带 x/y，与 wxapp 同形态）。
 * - tooltip 显隐开关读 properties['show-tooltip']（支付宝 properties 与
 *   data 不合并，wxapp 代码里的 this.data['show-tooltip'] 在本端不成立）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  applyChartHidden,
  buildChartGeometry,
  buildChartLayout,
  buildChartViewState,
  completeProbeColors,
  getChartAriaLabel,
  getChartEmptyText,
  hitToSelectDetail,
  hitToTooltip,
  hitTestChart,
  LH_CHART_DEFAULTS,
  LH_CHART_FALLBACK_COLORS,
  LH_CHART_PROBE_TOKENS,
  LH_CHART_TOOLTIP_HIDDEN,
  normalizeChartType,
  resolveChartLabels,
  type LhChartGeometry,
  type LhChartHit,
  type LhChartProps,
  type LhChartTooltipState,
} from './logic'
import { normalizePropsKeys } from '../../utils/props'
import { buildCanvasTheme, drawChartScene } from './render'
import { normalizeSeries } from '@lh-ui/share/lib/core/chart/logic'

/** 支付宝 canvas 2d 上下文最小类型（drawChartScene 内部按宽松形态消费） */
type LhChartCtx = Record<string, any>

/** 支付宝 canvas 2d 节点最小类型（fields({ node: true }) 产出） */
interface LhChartCanvasNode {
  width: number
  height: number
  getContext(type: '2d'): LhChartCtx
  requestAnimationFrame?(callback: () => void): number
  cancelAnimationFrame?(id: number): void
}

/** SelectorQuery fields 产出（node + size） */
interface LhChartNodeFields {
  node?: LhChartCanvasNode
  width?: number
  height?: number
}

/** 支付宝 SelectorQuery 最小类型（fields 链式） */
interface SelectorQueryLike {
  select(selector: string): {
    boundingClientRect(): SelectorQueryLike
    fields(options: Record<string, unknown>, callback?: (res: unknown) => void): SelectorQueryLike
  }
  selectAll(selector: string): {
    fields(options: Record<string, unknown>, callback?: (res: unknown) => void): SelectorQueryLike
  }
  exec(callback?: (result: unknown[]) => void): void
}

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my: { getSystemInfoSync(): { pixelRatio?: unknown; windowWidth?: unknown; windowHeight?: unknown } } | undefined

/** 触摸事件形态（canvas 事件 touches 带 x/y 相对画布坐标） */
interface LhChartTouchEvent {
  touches?: Array<{ x?: number; y?: number; clientX?: number; clientY?: number }>
  changedTouches?: Array<{ x?: number; y?: number; clientX?: number; clientY?: number }>
}

/** 组件实例（非响应式字段 + 本组件方法） */
interface LhChartInstance extends AlipayComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用；empty 切换时清空） */
  canvas: LhChartCanvasNode | null
  ctx: LhChartCtx | null
  canvasCssWidth: number
  canvasCssHeight: number
  /** 探针 token → 具体颜色（缓存，renderChart 前刷新） */
  probeColors: Record<string, string>
  /** 图例隐藏集合（bar/line=系列序号，pie=扇区序号） */
  legendHidden: number[]
  /** 当前几何体与类目（hit-test 与重绘复用） */
  currentGeometry: LhChartGeometry | null
  currentLabels: string[]
  /** 最近一次命中（touchend 提交 select 事件用） */
  lastHit: LhChartHit | null
  /** 触摸落点画布矩形（clientX 兜底换算用） */
  touchRect: { left: number; top: number } | null
  /** 入场动画 rAF 句柄 */
  rafId: number
  /** 渲染合流标记（observer 高频触发时按 nextTick 合并） */
  renderPending: boolean
  /** 非首次渲染（尺寸变化重初始化）跳过入场动画 */
  skipAnimation: boolean

  updateViewState(): void
  initCanvas(): void
  scheduleRender(): void
  renderChart(): void
  resolveTheme(): Promise<Record<string, string>>
  drawScene(probeColors: Record<string, string>, animated: boolean): void
  /** 入场动画帧驱动：canvas 节点 rAF 优先，不支持时 setTimeout 16ms 降级 */
  requestFrame(callback: () => void): number
  cancelAnimation(): void
  touchPoint(event: LhChartTouchEvent): { x: number; y: number } | null
  applyTouchHit(event: LhChartTouchEvent): void
  onTouchStart(this: LhChartInstance, event: LhChartTouchEvent): void
  onTouchMove(this: LhChartInstance, event: LhChartTouchEvent): void
  onTouchEnd(this: LhChartInstance, event: LhChartTouchEvent): void
  onLegendTap(this: LhChartInstance, event: { currentTarget?: { dataset?: { index?: number | string } } }): void
}

/** 实例唯一 id 序号 */
let chartSeq = 0

export function createLhChartOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      type: { type: String, value: LH_CHART_DEFAULTS.type },
      data: { type: Object, value: LH_CHART_DEFAULTS.data },
      height: { type: Number, value: LH_CHART_DEFAULTS.height },
      animated: { type: Boolean, value: LH_CHART_DEFAULTS.animated },
      'show-legend': { type: Boolean, value: LH_CHART_DEFAULTS.showLegend },
      'show-tooltip': { type: Boolean, value: LH_CHART_DEFAULTS.showTooltip },
      smooth: { type: Boolean, value: LH_CHART_DEFAULTS.smooth },
      stack: { type: Boolean, value: LH_CHART_DEFAULTS.stack },
      'inner-radius': { type: Number, value: LH_CHART_DEFAULTS.innerRadius },
      'empty-text': { type: String, value: LH_CHART_DEFAULTS.emptyText },
    },

    data: {
      classes: [] as string[],
      legend: [] as ReturnType<typeof buildChartViewState>['legend'],
      empty: true,
      emptyText: '',
      ariaLabel: '统计图',
      canvasHeight: LH_CHART_DEFAULTS.height,
      tooltip: LH_CHART_TOOLTIP_HIDDEN,
    },

    observers: {
      'data, type, smooth, stack, inner-radius, show-legend': function (this: LhChartInstance) {
        this.updateViewState()
        this.scheduleRender()
      },
      height: function (this: LhChartInstance) {
        this.updateViewState()
        // 画布 CSS 高度变化 → 重建后备存储（backing store）后重绘
        // （支付宝无 nextTick 全局 API，setTimeout 0 等价合流，头注释登记）
        setTimeout(() => this.initCanvas(), 0)
      },
    },

    lifetimes: {
      attached(this: LhChartInstance) {
        chartSeq += 1
        this.canvasId = `lh-chart-${chartSeq}`
        this.legendHidden = []
        this.probeColors = {}
        this.updateViewState()
      },
      ready(this: LhChartInstance) {
        if (!this.data.empty) this.initCanvas()
      },
      detached(this: LhChartInstance) {
        this.cancelAnimation()
      },
    },

    methods: {
      updateViewState(this: LhChartInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const view = buildChartViewState(props, this.legendHidden ?? [])
        this.setData({
          classes: view.classes,
          legend: view.legend,
          empty: view.empty,
          emptyText: getChartEmptyText(props),
          ariaLabel: getChartAriaLabel(),
          canvasHeight: view.canvasHeight,
        })
      },

      initCanvas(this: LhChartInstance) {
        if (this.data.empty) {
          this.canvas = null
          this.ctx = null
          return
        }
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        try {
          query
            .select(`#${this.canvasId}`)
            .fields({ node: true, size: true }, (raw) => {
              // exec 回调形态兼容：fields callback 直接收对象或 exec 数组首项
              const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                | LhChartNodeFields
                | undefined
              const canvas = node?.node
              if (!canvas || node?.width == null) {
                console.warn('[lh-ui] lh-chart canvas 节点获取失败，图表未渲染')
                return
              }
              const dpr = getDevicePixelRatio()
              canvas.width = node.width * dpr
              canvas.height = (node.height ?? 0) * dpr
              const ctx = canvas.getContext('2d')
              ctx.scale(dpr, dpr)
              this.canvas = canvas
              this.ctx = ctx
              this.canvasCssWidth = node.width
              this.canvasCssHeight = node.height ?? 0
              this.skipAnimation = false
              this.renderChart()
            })
            .exec()
        } catch (error) {
          console.warn('[lh-ui] lh-chart canvas 初始化失败：', error)
        }
      },

      scheduleRender(this: LhChartInstance) {
        if (this.renderPending) return
        this.renderPending = true
        setTimeout(() => {
          this.renderPending = false
          // 首次渲染后 canvas 才存在；empty 切回 false 时节点刚重建，重初始化
          if (!this.ctx || this.data.empty === false) {
            this.initCanvas()
          } else {
            this.renderChart()
          }
        }, 0)
      },

      renderChart(this: LhChartInstance) {
        if (!this.ctx || this.data.empty) return
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const type = normalizeChartType(props.type)
        const data = (props.data ?? { series: [] }) as LhChartProps['data']
        const labels = resolveChartLabels(data)
        const normalized = normalizeSeries(data.series ?? [], labels.length)
        const visible = applyChartHidden(type, normalized, this.legendHidden ?? [])
        if (visible.length === 0) return

        const layout = buildChartLayout(type, this.canvasCssWidth, this.canvasCssHeight)
        const geom = buildChartGeometry(type, labels, visible, layout, {
          smooth: props.smooth,
          stack: props.stack,
          innerRadius: props.innerRadius,
        })
        this.currentGeometry = geom
        this.currentLabels = labels

        this.resolveTheme().then((probeColors) => {
          this.probeColors = probeColors
          this.drawScene(probeColors, props.animated !== false && !this.skipAnimation)
        })
      },

      /** 探针视图计算样式 → token 颜色映射（失败走 completeProbeColors 回退） */
      resolveTheme(this: LhChartInstance): Promise<Record<string, string>> {
        return new Promise((resolve) => {
          try {
            const query = this.createSelectorQuery() as SelectorQueryLike | undefined
            if (!query || typeof query.selectAll !== 'function') {
              resolve(completeProbeColors({}))
              return
            }
            query
              .selectAll('.lh-chart__probe')
              .fields({ computedStyle: ['color'] }, (raw) => {
                const nodes = ((Array.isArray(raw) ? raw[0] : raw) ?? []) as Array<
                  Record<string, unknown>
                >
                const probeColors: Record<string, string> = {}
                LH_CHART_PROBE_TOKENS.forEach((token, i) => {
                  const color = nodes[i]?.color
                  if (typeof color === 'string' && color) probeColors[token] = color
                })
                resolve(completeProbeColors(probeColors))
              })
              .exec()
          } catch (error) {
            console.warn('[lh-ui] lh-chart 主题探针失败，使用回退色板：', error)
            resolve(completeProbeColors({}))
          }
        })
      },

      drawScene(
        this: LhChartInstance,
        probeColors: Record<string, string>,
        animated: boolean,
      ) {
        if (!this.ctx || !this.canvas || !this.currentGeometry) return
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        const type = normalizeChartType(props.type)
        const layout = buildChartLayout(type, this.canvasCssWidth, this.canvasCssHeight)
        const theme = buildCanvasTheme(probeColors, LH_CHART_FALLBACK_COLORS)
        const geom = this.currentGeometry

        if (!animated) {
          drawChartScene(this.ctx, type, geom, layout, this.currentLabels, theme, {
            probeColors,
            progress: 1,
          })
          return
        }

        this.cancelAnimation()
        const duration = 450
        const start = Date.now()
        const step = () => {
          const progress = Math.min(1, (Date.now() - start) / duration)
          drawChartScene(this.ctx!, type, geom, layout, this.currentLabels, theme, {
            probeColors,
            progress,
          })
          if (progress < 1) {
            this.rafId = this.requestFrame(step)
          } else {
            this.rafId = 0
          }
        }
        this.rafId = this.requestFrame(step)
      },

      /** 入场动画帧驱动：canvas 节点 rAF 优先，不支持时 setTimeout 16ms 降级 */
      requestFrame(this: LhChartInstance, callback: () => void): number {
        const canvas = this.canvas as LhChartCanvasNode | null
        if (canvas && typeof canvas.requestAnimationFrame === 'function') {
          return canvas.requestAnimationFrame(callback)
        }
        return setTimeout(callback, 16) as unknown as number
      },

      cancelAnimation(this: LhChartInstance) {
        const canvas = this.canvas as LhChartCanvasNode | null
        if (
          this.rafId &&
          canvas &&
          typeof canvas.cancelAnimationFrame === 'function'
        ) {
          canvas.cancelAnimationFrame(this.rafId)
        } else if (this.rafId) {
          clearTimeout(this.rafId)
        }
        this.rafId = 0
      },

      /** 触摸点 → 画布逻辑坐标（canvas 事件 x/y 优先；兜底 clientX - 画布矩形） */
      touchPoint(this: LhChartInstance, event: LhChartTouchEvent): { x: number; y: number } | null {
        const t = event.touches?.[0] ?? event.changedTouches?.[0]
        if (!t) return null
        if (typeof t.x === 'number' && typeof t.y === 'number') return { x: t.x, y: t.y }
        if (
          typeof t.clientX === 'number' &&
          typeof t.clientY === 'number' &&
          this.touchRect
        ) {
          return { x: t.clientX - this.touchRect.left, y: t.clientY - this.touchRect.top }
        }
        return null
      },

      applyTouchHit(this: LhChartInstance, event: LhChartTouchEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhChartProps
        if (!props.showTooltip || this.data.empty || !this.currentGeometry) return
        const point = this.touchPoint(event)
        if (!point) return
        const hit = hitTestChart(
          normalizeChartType(props.type),
          this.currentGeometry,
          point.x,
          point.y,
        ) as LhChartHit | null
        const currentTooltip = this.data.tooltip as LhChartTooltipState | undefined
        if (!hit) {
          if (currentTooltip?.visible) {
            this.setData({ tooltip: LH_CHART_TOOLTIP_HIDDEN })
          }
          this.lastHit = null
          return
        }
        this.lastHit = hit
        this.setData({
          tooltip: hitToTooltip(hit, normalizeChartType(props.type), this.currentGeometry),
        })
      },

      onTouchStart(this: LhChartInstance, event: LhChartTouchEvent) {
        this.applyTouchHit(event)
      },

      onTouchMove(this: LhChartInstance, event: LhChartTouchEvent) {
        this.applyTouchHit(event)
      },

      onTouchEnd(this: LhChartInstance) {
        // 抬手提交 select 事件并收起 tooltip（命中数据见 detail）
        if (this.lastHit) {
          this.triggerEvent(
            'select',
            hitToSelectDetail(this.lastHit) as unknown as Record<string, unknown>,
          )
          this.lastHit = null
        }
        const currentTooltip = this.data.tooltip as LhChartTooltipState | undefined
        if (currentTooltip?.visible) {
          this.setData({ tooltip: LH_CHART_TOOLTIP_HIDDEN })
        }
      },

      onLegendTap(
        this: LhChartInstance,
        event: { currentTarget?: { dataset?: { index?: number | string } } },
      ) {
        const raw = event.currentTarget?.dataset?.index
        const index = typeof raw === 'number' ? raw : Number(raw)
        if (!Number.isFinite(index)) return
        const hidden = this.legendHidden ?? []
        this.legendHidden = hidden.includes(index)
          ? hidden.filter((i) => i !== index)
          : hidden.concat(index)
        this.updateViewState()
        this.scheduleRender()
      },
    },
  }
}

/** DPR（my.getSystemInfoSync().pixelRatio；取不到回退 1） */
function getDevicePixelRatio(): number {
  try {
    const api = typeof my !== 'undefined' ? my : undefined
    const ratio = Number(api?.getSystemInfoSync?.().pixelRatio)
    return Number.isFinite(ratio) && ratio > 0 ? ratio : 1
  } catch {
    return 1
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhChartOptions())
}
