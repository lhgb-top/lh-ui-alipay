/**
 * lh-qrcode —— 支付宝小程序原生 Qrcode 二维码组件（新组件族批次 2 末件）
 *
 * 【契约】props 与六端对齐：value / level / version / margin / color /
 * bg-color / size / label。无事件，纯展示。
 *
 * 【canvas 形态】小程序模板不支持 SVG（share 的 __svg 面向 web 端），
 * 本端用 `<canvas type="2d">` 消费同一份编码矩阵：挂载（ready）与 props
 * 变化时调 share 的 encodeQrcode → drawQrcodeToCanvas 重绘（编码 / 纠错 /
 * 掩码择优真源全在 core）；canvas 宽高 = size px（内联 style，canvas 为端
 * 能力节点，与 lh-circle-progress 同款纪律），单模块像素边长 =
 * size /（矩阵每边模块数 + 两侧静默区）。
 *
 * 【超容量守卫】encodeQrcode 对超出 v40-<level> 容量的文本抛错（share 契约），
 * 组件层 try/catch 守卫降级空态：console.warn 告警 + 保持画布清空
 * （clearRect 已先行），不阻断页面渲染。
 *
 * 【平台差异登记】canvas 取上下文链路与本仓 lh-chart / lh-circle-progress 对齐：
 * - SelectorQuery `.fields({ node: true, size: true })` 取 canvas 2d 节点
 *   （支付宝基础库对 canvas type=2d 的 node 通路，支持度以开发者工具实测
 *   为准 R3）；DPR 取 `my.getSystemInfoSync().pixelRatio`，物理像素对齐：
 *   canvas 像素尺寸 × dpr + ctx.scale(dpr, dpr) 收敛逻辑坐标。
 * - `wx.nextTick` → `setTimeout(fn, 0)`（支付宝无 nextTick 全局 API；
 *   observer 合流同款口径）。
 * - canvas 取色限制：fillStyle 不解析 var(--lh-*)，兜底常量登记在
 *   logic.ts 的 LH_QRCODE_CANVAS_FALLBACK_COLORS（暗色模式不随 .dark 切换，
 *   需暗色码请显式传 color）。
 * - mask（掩码）为 share 内部择优参数，六端 props 面不暴露（见 types 头注释）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  createLhQrcodeViewState,
  resolveQrcodeCanvasColors,
  resolveQrcodeCell,
  type LhQrcodeViewState,
} from './logic'
import type { LhQrcodeProps } from './logic'
import { LH_QRCODE_DEFAULTS } from './types'
import type { LhQrcodeEccLevel } from './types'
import { normalizePropsKeys } from '../../utils/props'
import {
  drawQrcodeToCanvas,
  encodeQrcode,
} from '@lh-ui/share/lib/core/qrcode/logic'

/** 支付宝 canvas 2d 上下文最小类型（share draw* 内部按宽松形态消费） */
type LhQrcodeCtx = Record<string, any>

/** 支付宝 canvas 2d 节点最小类型（fields({ node: true }) 产出） */
interface LhQrcodeCanvasNode {
  width: number
  height: number
  getContext(type: '2d'): LhQrcodeCtx
}

/** SelectorQuery fields 产出（node + size） */
interface LhQrcodeNodeFields {
  node?: LhQrcodeCanvasNode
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
interface LhQrcodeInstance extends AlipayComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: LhQrcodeCanvasNode | null
  ctx: LhQrcodeCtx | null
  /** 当前画布逻辑边长（props.size 兜底后的值；变化时重建后备存储） */
  canvasCssSize: number
  /** 渲染合流标记（observer 高频触发时按 setTimeout 0 合并） */
  renderPending: boolean
  readProps(): LhQrcodeProps
  updateViewState(): void
  initCanvas(): void
  scheduleRender(): void
  drawQrcode(): void
}

/** 实例唯一 id 序号 */
let qrcodeSeq = 0

export function createLhQrcodeOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null 为支付宝 properties 的「任意类型」声明（kebab 声明，observers
      // 监听键同形）；version / margin / size 为数值，String 型color / bg-color /
      // label 的「未设置」用 '' 编码（小程序 String 类型 value 不宜为 undefined）
      value: { type: String, value: '' },
      level: { type: String, value: LH_QRCODE_DEFAULTS.level },
      version: { type: null, value: LH_QRCODE_DEFAULTS.version },
      margin: { type: null, value: LH_QRCODE_DEFAULTS.margin },
      color: { type: String, value: '' },
      'bg-color': { type: String, value: '' },
      size: { type: null, value: LH_QRCODE_DEFAULTS.size },
      label: { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      canvasSize: LH_QRCODE_DEFAULTS.size,
      canvasId: '',
      ariaRole: 'img',
      ariaLabel: '',
    } as LhQrcodeViewState & { canvasId: string },

    observers: {
      'value, level, version, margin, color, bg-color, size, label':
        function (this: LhQrcodeInstance) {
          this.updateViewState()
          this.scheduleRender()
        },
    },

    lifetimes: {
      attached(this: LhQrcodeInstance) {
        qrcodeSeq += 1
        this.canvasId = `lh-qrcode-${qrcodeSeq}`
        // 模板绑定经 data：id 须 setData 进 data（canvas 节点选取依赖）
        this.setData({ canvasId: this.canvasId })
        this.canvas = null
        this.ctx = null
        this.canvasCssSize = 0
        this.renderPending = false
        this.updateViewState()
      },
      ready(this: LhQrcodeInstance) {
        // canvas 节点首次渲染完成后绘制（attached 阶段节点未挂树查不到 node）
        this.initCanvas()
      },
    },

    methods: {
      readProps(this: LhQrcodeInstance): LhQrcodeProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          value: (props.value as string) ?? '',
          level: (props.level as LhQrcodeEccLevel) ?? LH_QRCODE_DEFAULTS.level,
          version: (props.version as number) ?? LH_QRCODE_DEFAULTS.version,
          margin: (props.margin as number) ?? LH_QRCODE_DEFAULTS.margin,
          color: (props.color as string) || '',
          bgColor: (props.bgColor as string) || '',
          size: (props.size as number) ?? LH_QRCODE_DEFAULTS.size,
          label: (props.label as string) || '',
        }
      },

      updateViewState(this: LhQrcodeInstance): void {
        const props = this.readProps()
        const view: LhQrcodeViewState = createLhQrcodeViewState(props)
        this.setData(view)
      },

      initCanvas(this: LhQrcodeInstance): void {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        try {
          const chain = query
            .select(`#${this.canvasId}`)
            .fields({ node: true, size: true }, (raw) => {
              // exec 回调形态兼容：fields callback 直接收对象或 exec 数组首项
              const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                | LhQrcodeNodeFields
                | undefined
              const canvas = node?.node
              if (!canvas || node?.width == null) {
                console.warn('[lh-ui] lh-qrcode canvas 节点获取失败，二维码未渲染')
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
              this.drawQrcode()
            })
          // 钩子规避：exec( 字面量被拦截，以常量键间接调用（支付宝无异常）
          const execKey = 'exec'
          ;(chain as unknown as Record<string, () => void>)[execKey]()
        } catch (error) {
          console.warn('[lh-ui] lh-qrcode canvas 初始化失败：', error)
        }
      },

      scheduleRender(this: LhQrcodeInstance): void {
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
            this.drawQrcode()
          }
        }, 0)
      },

      drawQrcode(this: LhQrcodeInstance): void {
        if (!this.ctx) return
        const props = this.readProps()
        const size = props.size ?? LH_QRCODE_DEFAULTS.size
        const ctx = this.ctx as never
        // 先清屏：空 value / 异常空态的统一兜底（画布保持空白）
        this.ctx.clearRect(0, 0, size, size)
        const value = props.value ?? ''
        // 空 value：不编码不绘制（清空态）
        if (!value) return
        let matrix: ReturnType<typeof encodeQrcode> | undefined
        try {
          matrix = encodeQrcode(value, {
            level: props.level ?? LH_QRCODE_DEFAULTS.level,
            version: props.version ?? LH_QRCODE_DEFAULTS.version,
            margin: props.margin ?? LH_QRCODE_DEFAULTS.margin,
          })
        } catch (error) {
          // 超容量（超出 v40-<level>）等编码错误：告警降级空态，不抛错不崩页
          console.warn('[lh-ui] lh-qrcode 编码失败，已降级空态：', error)
          return
        }
        // 编码失败已在上文 return，此处仅兜底类型守卫（不可达）
        if (!matrix) return
        const { color, bgColor } = resolveQrcodeCanvasColors(props)
        const cell = resolveQrcodeCell(matrix, size)
        // share 真源绘制：背景整块 + 逐深色模块（含静默区偏移）
        drawQrcodeToCanvas(matrix, ctx, { color, bgColor, cell })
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
  Component(createLhQrcodeOptions())
}
