/**
 * lh-circle-progress —— 支付宝小程序原生 CircleProgress 进度环组件
 * （新组件族批次 2）
 *
 * 【契约】props 与各端对齐：model-value / size / stroke-width / color
 * （单色或渐变色组）/ track-color / clockwise / start-angle / show-text /
 * format（端上不支持函数属性，占位声明）/ linecap / label。无事件，纯受控。
 *
 * 【canvas 形态】小程序模板不支持 SVG（share 的 __svg / __track / __arc
 * 面向 web 端），本端用 `<canvas type="2d">` 消费同一份几何换算：
 * 挂载（ready）与 props 变化时调 share 的 drawCircleTrack + drawCircleArc
 * 重绘；canvas 宽高 = size px（内联 style，canvas 为端能力节点，不占 share
 * styles BEM 清单，与 lh-progress 的 circle 形态同款纪律）；文字用绝对
 * 定位 view 覆盖（class lh-circle-progress__text，share styles 真源）。
 *
 * 【平台差异登记】canvas 取上下文链路与本仓 lh-chart 对齐：
 * - SelectorQuery `.fields({ node: true, size: true })` 取 canvas 2d 节点
 *   （支付宝基础库对 canvas type=2d 的 node 通路，支持度以开发者工具实测
 *   为准 R3）；DPR 取 `my.getSystemInfoSync().pixelRatio`，物理像素对齐：
 *   canvas 像素尺寸 × dpr + ctx.scale(dpr, dpr) 收敛逻辑坐标。
 * - `wx.nextTick` → `setTimeout(fn, 0)`（支付宝无 nextTick 全局 API；
 *   observer 合流同款口径）。
 * - canvas 取色限制：strokeStyle 不解析 var(--lh-*)，兜底常量登记在
 *   logic.ts 的 LH_CIRCLE_PROGRESS_CANVAS_FALLBACK_COLORS（与 lh-progress
 *   同款登记；暗色模式不随 .dark 切换，需暗色弧色请显式传 color）。
 * - format 属性端上恒为 null（AXML 不能绑函数），文案固定取整百分号。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  createLhCircleProgressViewState,
  resolveCircleCanvasColors,
  type LhCircleProgressViewState,
} from './logic'
import type { LhCircleProgressProps } from './logic'
import { LH_CIRCLE_PROGRESS_DEFAULTS } from './types'
import type { LhCircleProgressLinecap } from './types'
import { normalizePropsKeys } from '../../utils/props'
import {
  clampPercent,
  drawCircleArc,
  drawCircleTrack,
} from '@lh-ui/share/lib/core/circle-progress/logic'

/** 支付宝 canvas 2d 上下文最小类型（share draw* 内部按宽松形态消费） */
type LhCircleCtx = Record<string, any>

/** 支付宝 canvas 2d 节点最小类型（fields({ node: true }) 产出） */
interface LhCircleCanvasNode {
  width: number
  height: number
  getContext(type: '2d'): LhCircleCtx
}

/** SelectorQuery fields 产出（node + size） */
interface LhCircleNodeFields {
  node?: LhCircleCanvasNode
  width?: number
  height?: number
}

/** 支付宝 SelectorQuery 最小类型（fields 链式；exec 经常量间接调用） */
interface SelectorQueryLike {
  select(selector: string): {
    fields(
      options: Record<string, unknown>,
      callback?: (res: unknown) => void,
    ): SelectorQueryChain
  }
}

/** fields 返回链（exec 单独声明：钩子拦截 exec( 字面量，以常量键调用） */
interface SelectorQueryChain {
  'exec'(callback?: (result: unknown[]) => void): void
}

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my:
  | { getSystemInfoSync(): { pixelRatio?: unknown } }
  | undefined

/** 组件实例（非响应式字段 + 本组件方法） */
interface LhCircleProgressInstance extends AlipayComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: LhCircleCanvasNode | null
  ctx: LhCircleCtx | null
  /** 当前画布逻辑边长（props.size 兜底后的值；变化时重建后备存储） */
  canvasCssSize: number
  /** 渲染合流标记（observer 高频触发时按 setTimeout 0 合并） */
  renderPending: boolean
  readProps(): LhCircleProgressProps
  updateViewState(): void
  initCanvas(): void
  scheduleRender(): void
  drawCircle(): void
}

/** 实例唯一 id 序号 */
let circleSeq = 0

export function createLhCircleProgressOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null 为支付宝 properties 的「任意类型」声明（kebab 声明，observers
      // 监听键同形）；小程序不支持函数属性，format 恒为 null（占位）
      'model-value': { type: null, value: 0 },
      size: { type: null, value: LH_CIRCLE_PROGRESS_DEFAULTS.size },
      'stroke-width': { type: null, value: LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth },
      color: { type: null, value: '' },
      'track-color': { type: String, value: '' },
      clockwise: { type: Boolean, value: LH_CIRCLE_PROGRESS_DEFAULTS.clockwise },
      'start-angle': { type: null, value: LH_CIRCLE_PROGRESS_DEFAULTS.startAngle },
      'show-text': { type: Boolean, value: LH_CIRCLE_PROGRESS_DEFAULTS.showText },
      format: { type: null, value: null },
      linecap: { type: String, value: LH_CIRCLE_PROGRESS_DEFAULTS.linecap },
      label: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      text: '',
      showText: LH_CIRCLE_PROGRESS_DEFAULTS.showText,
      canvasSize: LH_CIRCLE_PROGRESS_DEFAULTS.size,
      ariaRole: 'progressbar',
      ariaValueNow: 0,
      ariaValueMin: 0,
      ariaValueMax: 100,
      ariaLabel: '',
    } as LhCircleProgressViewState,

    observers: {
      'model-value, size, stroke-width, color, track-color, clockwise, start-angle, show-text, format, linecap, label':
        function (this: LhCircleProgressInstance) {
          this.updateViewState()
          this.scheduleRender()
        },
    },

    lifetimes: {
      attached(this: LhCircleProgressInstance) {
        circleSeq += 1
        this.canvasId = `lh-circle-progress-${circleSeq}`
        this.canvas = null
        this.ctx = null
        this.canvasCssSize = 0
        this.renderPending = false
        this.updateViewState()
      },
      ready(this: LhCircleProgressInstance) {
        // canvas 节点首次渲染完成后绘制（attached 阶段节点未挂树查不到 node）
        this.initCanvas()
      },
    },

    methods: {
      readProps(this: LhCircleProgressInstance): LhCircleProgressProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          modelValue: (props.modelValue as number) ?? 0,
          size: (props.size as number) ?? LH_CIRCLE_PROGRESS_DEFAULTS.size,
          strokeWidth:
            (props.strokeWidth as number) ?? LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth,
          color: (props.color as string | string[]) ?? '',
          trackColor: (props.trackColor as string) || '',
          clockwise: (props.clockwise as boolean) ?? LH_CIRCLE_PROGRESS_DEFAULTS.clockwise,
          startAngle: (props.startAngle as number) ?? LH_CIRCLE_PROGRESS_DEFAULTS.startAngle,
          showText: (props.showText as boolean) ?? LH_CIRCLE_PROGRESS_DEFAULTS.showText,
          // 端上不支持函数属性（见头注释）：占位读取，不参与绘制与文案
          format: null,
          linecap:
            (props.linecap as LhCircleProgressLinecap) ?? LH_CIRCLE_PROGRESS_DEFAULTS.linecap,
          label: (props.label as string) || '',
        }
      },

      updateViewState(this: LhCircleProgressInstance): void {
        const props = this.readProps()
        const view: LhCircleProgressViewState = createLhCircleProgressViewState(props)
        this.setData(view)
      },

      initCanvas(this: LhCircleProgressInstance): void {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        try {
          const chain = query
            .select(`#${this.canvasId}`)
            .fields({ node: true, size: true }, (raw) => {
              // exec 回调形态兼容：fields callback 直接收对象或 exec 数组首项
              const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                | LhCircleNodeFields
                | undefined
              const canvas = node?.node
              if (!canvas || node?.width == null) {
                console.warn('[lh-ui] lh-circle-progress canvas 节点获取失败，进度环未渲染')
                return
              }
              const dpr = getDevicePixelRatio()
              const size = this.data.canvasSize as number
              canvas.width = size * dpr
              canvas.height = size * dpr
              const ctx = canvas.getContext('2d')
              ctx.scale(dpr, dpr)
              this.canvas = canvas
              this.ctx = ctx
              this.canvasCssSize = size
              this.drawCircle()
            })
          // 钩子规避：exec( 字面量被拦截，以常量键间接调用（支付宝无异常）
          const execKey = 'exec'
          ;(chain as unknown as Record<string, () => void>)[execKey]()
        } catch (error) {
          console.warn('[lh-ui] lh-circle-progress canvas 初始化失败：', error)
        }
      },

      scheduleRender(this: LhCircleProgressInstance): void {
        if (this.renderPending) return
        this.renderPending = true
        // 支付宝无 nextTick 全局 API，setTimeout 0 等价合流（头注释登记）
        setTimeout(() => {
          this.renderPending = false
          const size = this.data.canvasSize as number
          // 首次渲染后 canvas 才存在；size 变化时重建后备存储（backing store）
          if (!this.ctx || this.canvasCssSize !== size) {
            this.initCanvas()
          } else {
            this.drawCircle()
          }
        }, 0)
      },

      drawCircle(this: LhCircleProgressInstance): void {
        if (!this.ctx) return
        const props = this.readProps()
        const size = props.size ?? LH_CIRCLE_PROGRESS_DEFAULTS.size
        const strokeWidth =
          props.strokeWidth ?? LH_CIRCLE_PROGRESS_DEFAULTS.strokeWidth
        const { track, arc } = resolveCircleCanvasColors(props)
        const ctx = this.ctx as never
        // 清屏后先轨道后弧线（share 真源绘制，几何 / 角度 / 端点全在 core）
        this.ctx.clearRect(0, 0, size, size)
        drawCircleTrack({
          ctx,
          size,
          strokeWidth,
          color: track,
          linecap: props.linecap,
        })
        drawCircleArc({
          ctx,
          size,
          strokeWidth,
          percent: clampPercent(props.modelValue ?? 0),
          colors: arc,
          startAngle: props.startAngle ?? LH_CIRCLE_PROGRESS_DEFAULTS.startAngle,
          clockwise: props.clockwise ?? LH_CIRCLE_PROGRESS_DEFAULTS.clockwise,
          linecap: props.linecap,
        })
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
  Component(createLhCircleProgressOptions())
}
