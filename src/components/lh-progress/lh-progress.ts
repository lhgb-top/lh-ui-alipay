/**
 * lh-progress —— 支付宝小程序原生 Progress 组件
 *
 * 结构对齐 share styles/progress：
 * - line 形态：轨道（__bar，高度内联）+ 已填充段（__bar-inner，宽度百分比与颜色
 *   内联）+ 文字（__text）
 * - circle 形态（2026-11-05 canvas 2d 升级，见 logic.ts 登记）：__circle 容器 +
 *   canvas 2d 绘底环与进度弧（弧度参数 getCircleDashArray 纯函数产出）+
 *   __circle-text 居中文字
 *
 * 【canvas 节点登记】circle 的 <canvas type="2d"> 是端能力节点而非装饰元素：
 * 宽高走内联 style，不占 share styles BEM 类名清单（不自造 class，对齐
 * AGENTS.md「share 没有的结构性元素用内联 style」纪律）；节点选取与绘制走
 * id（#lh-progress-canvas）。取色限制见 logic.ts「canvas 取色限制」登记。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  getCircleDashArray,
  getClampedPercent,
  getProgressBarStyle,
  getProgressCanvasColors,
  getProgressClasses,
  getProgressText,
  LH_PROGRESS_DEFAULTS,
} from './logic'
import type { LhProgressProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 支付宝全局 my（dpr 读取；vitest / node 环境不存在） */
declare const my: { getSystemInfoSync?: () => { pixelRatio?: number } } | undefined

/** canvas 2d 上下文最小接口（tsconfig 无 DOM lib，只声明本组件用到的方法） */
interface LhCanvas2DContext {
  scale(x: number, y: number): void
  beginPath(): void
  arc(x: number, y: number, radius: number, startAngle: number, endAngle: number): void
  stroke(): void
  lineWidth: number
  lineCap: string
  strokeStyle: string
}

/** 支付宝 canvas 2d 节点最小接口（createSelectorQuery().node().exec 产出） */
interface LhCanvas2DNode {
  width: number
  height: number
  getContext(type: '2d'): LhCanvas2DContext
}

/** 组件实例（追加本组件自定义方法） */
interface LhProgressInstance extends AlipayComponentInstance {
  buildViewState(props: LhProgressProps): Record<string, unknown>
  /** circle 形态：查询 canvas 节点并绘制底环 + 进度弧 */
  drawCircle(): void
}

export function createLhProgressOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      percentage: { type: Number, value: LH_PROGRESS_DEFAULTS.percentage },
      type: { type: String, value: LH_PROGRESS_DEFAULTS.type },
      status: { type: String, value: LH_PROGRESS_DEFAULTS.status },
      color: { type: String, value: LH_PROGRESS_DEFAULTS.color },
      'stroke-width': { type: Number, value: LH_PROGRESS_DEFAULTS.strokeWidth },
      width: { type: Number, value: LH_PROGRESS_DEFAULTS.width },
      'show-text': { type: Boolean, value: LH_PROGRESS_DEFAULTS.showText },
    },

    data: {
      classes: [] as string[],
      text: '',
      barStyle: '',
      barHeight: LH_PROGRESS_DEFAULTS.strokeWidth,
      isCircle: false,
      circleSize: LH_PROGRESS_DEFAULTS.width,
    },

    observers: {
      'percentage, type, status, color, stroke-width, width, show-text': function (
        this: LhProgressInstance,
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhProgressProps
        this.setData(this.buildViewState(props))
        // circle 参数变化重绘（attached 阶段 canvas 未挂树，查询为空由守卫跳过）
        if (props.type === 'circle') this.drawCircle()
      },
    },

    lifetimes: {
      attached(this: LhProgressInstance) {
        this.setData(
          this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhProgressProps),
        )
      },
      ready(this: LhProgressInstance) {
        // canvas 节点首次渲染完成后绘制（attached 阶段节点未挂树查不到 node）
        this.drawCircle()
      },
    },

    methods: {
      buildViewState(props: LhProgressProps) {
        return {
          classes: getProgressClasses(props),
          text: getProgressText(props),
          barStyle: getProgressBarStyle(props),
          barHeight: props.strokeWidth,
          isCircle: props.type === 'circle',
          circleSize: props.width,
        }
      },
      /**
       * circle 绘制链路：createSelectorQuery 取 #lh-progress-canvas 的 node →
       * node.width/height 按 dpr 放大 + ctx.scale(dpr, dpr) 收敛逻辑坐标 →
       * 先描底环（整圈轨道色）再描进度弧（12 点钟起点顺时针推进）。
       * 查询 / 绘制异常（老基础库无 canvas 2d node 等）静默跳过，下次 observer 重试。
       */
      drawCircle(this: LhProgressInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhProgressProps
        if (props.type !== 'circle') return
        const size = props.width
        const strokeWidth = props.strokeWidth
        const { track, value } = getProgressCanvasColors(props)
        try {
          const query = this.createSelectorQuery() as {
            select: (selector: string) => {
              node: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query.select('#lh-progress-canvas').node().exec((result) => {
            const node = (result?.[0] as { node?: LhCanvas2DNode } | undefined)?.node
            if (!node || typeof node.getContext !== 'function') return
            // 物理像素对齐：canvas 像素尺寸 × dpr，逻辑坐标经 scale 收敛回 px
            const dpr =
              typeof my !== 'undefined' && typeof my.getSystemInfoSync === 'function'
                ? my.getSystemInfoSync().pixelRatio || 1
                : 1
            node.width = size * dpr
            node.height = size * dpr
            const ctx = node.getContext('2d')
            ctx.scale(dpr, dpr)
            const dash = getCircleDashArray(getClampedPercent(props), size, strokeWidth)
            ctx.lineWidth = strokeWidth
            ctx.lineCap = 'round'
            // 底环：整圈轨道色
            ctx.strokeStyle = track
            ctx.beginPath()
            ctx.arc(dash.cx, dash.cy, dash.radius, 0, Math.PI * 2)
            ctx.stroke()
            // 进度弧：0% 起止角重合，不重复描弧
            if (dash.progressLength > 0) {
              ctx.strokeStyle = value
              ctx.beginPath()
              ctx.arc(dash.cx, dash.cy, dash.radius, dash.startAngle, dash.endAngle)
              ctx.stroke()
            }
          })
        } catch {
          // 静默：保持空环，等待下次 observer 触发重绘
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhProgressOptions())
}
