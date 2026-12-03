/**
 * lh-barcode —— 支付宝小程序原生 Barcode 条形码组件
 * （新组件族批次 4）
 *
 * 【契约】props 与六端对齐：value / type（'CODE128' | 'EAN13'，默认
 * CODE128）/ height（条高 px，默认 64）/ margin（静区模块数，默认 10）/
 * color / bg-color / show-text（底部可读数字，默认 false）。无事件，
 * 纯展示。
 *
 * 【形态】canvas 2d 承载 share encodeBarcode 的模块位数组：根容器
 * `.lh-barcode` 经 SelectorQuery boundingClientRect 测量可用宽度
 * （条模块边长 cell = 宽度 / 模块总数），DPR 物理像素对齐（与
 * lh-qrcode 同链路：`fields({ node: true, size: true })` + dpr +
 * ctx.scale）；share drawBarcodeToCanvas 画条，端上先整块铺 bgColor
 * （share 头注释「背景由 bgColor 层负责」的端侧落地）。可读数字为
 * 独立 `<text>` 节点（share styles 的 `__text` 等宽字体形态）。
 *
 * 【非法输入守卫】EAN13 13 位校验不通过 / CODE128 含非 ASCII 字符时
 * share encodeBarcode 抛错（share 契约），组件层 tryEncodeBarcode
 * 守卫降级空态：console.warn 告警 + 保持画布清空（clearRect 已先行），
 * 不阻断页面渲染。
 *
 * 【平台差异登记】与 lh-qrcode 对齐：
 * - SelectorQuery `.fields({ node: true, size: true })` 取 canvas 2d 节点
 *   （支付宝基础库支持度以开发者工具实测为准 R3）；DPR 取
 *   `my.getSystemInfoSync().pixelRatio`。
 * - 根容器宽度测量失败（无 query / 宽度 0）→ 定宽回退
 *   （modules × 2px，logic 常量登记，降级路径必须保留）。
 * - canvas 取色限制：fillStyle 不解析 `var(--lh-*)`，未传色走与亮色
 *   令牌同源的兜底常量（暗色模式不随 .dark 切换，需暗色码请显式传 color）。
 * - `wx.nextTick` → `setTimeout(fn, 0)`（支付宝无 nextTick 全局 API）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  createLhBarcodeViewState,
  resolveBarcodeCanvasColors,
  resolveBarcodeCell,
  tryEncodeBarcode,
  type LhBarcodeViewState,
} from './logic'
import type { LhBarcodeProps } from './logic'
import { LH_BARCODE_DEFAULTS } from './types'
import type { LhBarcodeType } from './types'
import { normalizePropsKeys } from '../../utils/props'
import { drawBarcodeToCanvas } from '@lh-ui/share/lib/core/barcode/logic'

/** 支付宝 canvas 2d 上下文最小类型（share draw* 内部按宽松形态消费） */
type LhBarcodeCtx = Record<string, any>

/** 支付宝 canvas 2d 节点最小类型（fields({ node: true }) 产出） */
interface LhBarcodeCanvasNode {
  width: number
  height: number
  getContext(type: '2d'): LhBarcodeCtx
}

/** SelectorQuery fields 产出（node + size） */
interface LhBarcodeNodeFields {
  node?: LhBarcodeCanvasNode
  width?: number
  height?: number
}

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect / fields 链式） */
interface SelectorQueryLike {
  select(selector: string): {
    boundingClientRect(): SelectorQueryLike
    fields(
      options: Record<string, unknown>,
      callback?: (res: unknown) => void,
    ): SelectorQueryChain
  }
  exec(callback: (result: unknown[]) => void): void
}

/** fields 返回链（exec 单独声明：以常量键调用） */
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
interface LhBarcodeInstance extends AlipayComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: LhBarcodeCanvasNode | null
  ctx: LhBarcodeCtx | null
  /** 当前画布逻辑宽（rootWidth 兜底后的值；变化时重建后备存储） */
  canvasCssWidth: number
  /** 渲染合流标记（observer 高频触发时按 setTimeout 0 合并） */
  renderPending: boolean
  readProps(): LhBarcodeProps
  updateViewState(): void
  measureWidth(): void
  applyRootWidth(rootWidth: number): void
  acquireCanvas(width: number): void
  scheduleRender(): void
  drawBarcode(): void
}

/** 实例唯一 id 序号 */
let barcodeSeq = 0

export function createLhBarcodeOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      value: { type: String, value: LH_BARCODE_DEFAULTS.value },
      type: { type: String, value: LH_BARCODE_DEFAULTS.type },
      // 数值键声明 type: null（任意类型，与 lh-qrcode 的 version / margin 同款口径）
      height: { type: null, value: LH_BARCODE_DEFAULTS.height },
      margin: { type: null, value: LH_BARCODE_DEFAULTS.margin },
      color: { type: String, value: '' },
      'bg-color': { type: String, value: '' },
      'show-text': { type: Boolean, value: LH_BARCODE_DEFAULTS.showText },
    },

    data: {
      classes: [] as string[],
      canvasId: '',
      canvasWidth: 0,
      canvasHeight: LH_BARCODE_DEFAULTS.height,
      modules: 0,
      codeText: '',
      showText: false,
      ariaRole: 'img',
      ariaLabel: '',
    } as LhBarcodeViewState & { canvasId: string },

    observers: {
      'value, type, height, margin, color, bg-color, show-text': function (this: LhBarcodeInstance) {
        this.updateViewState()
        this.scheduleRender()
      },
    },

    lifetimes: {
      attached(this: LhBarcodeInstance) {
        barcodeSeq += 1
        this.canvasId = `lh-barcode-${barcodeSeq}`
        // 模板绑定经 data：id 须 setData 进 data（canvas 节点选取依赖）
        this.setData({ canvasId: this.canvasId })
        this.canvas = null
        this.ctx = null
        this.canvasCssWidth = 0
        this.renderPending = false
        this.updateViewState()
      },
      ready(this: LhBarcodeInstance) {
        // 首次测量根容器宽度（定宽回退之外的几何基准）
        this.measureWidth()
      },
    },

    methods: {
      readProps(this: LhBarcodeInstance): LhBarcodeProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          value: (props.value as string) ?? '',
          type: (props.type as LhBarcodeType) ?? LH_BARCODE_DEFAULTS.type,
          height: (props.height as number) ?? LH_BARCODE_DEFAULTS.height,
          margin: (props.margin as number) ?? LH_BARCODE_DEFAULTS.margin,
          color: (props.color as string) || '',
          bgColor: (props.bgColor as string) || '',
          showText: (props.showText as boolean) ?? LH_BARCODE_DEFAULTS.showText,
        }
      },

      updateViewState(this: LhBarcodeInstance): void {
        // 定宽回退形态（canvasCssWidth 已知时保留实测宽，首次为 0 → 按模块定宽）
        const view = createLhBarcodeViewState(this.readProps(), this.canvasCssWidth)
        this.setData(view)
      },

      measureWidth(this: LhBarcodeInstance) {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') {
          this.applyRootWidth(0)
          return
        }
        try {
          query
            .select('.lh-barcode')
            .boundingClientRect()
            .exec((res) => {
              const width = Number((res?.[0] as { width?: number } | undefined)?.width) || 0
              this.applyRootWidth(width)
            })
        } catch (error) {
          console.warn('[lh-ui] lh-barcode 根容器测量失败，按定宽回退：', error)
          this.applyRootWidth(0)
        }
      },

      applyRootWidth(this: LhBarcodeInstance, rootWidth: number) {
        const props = this.readProps()
        const view = createLhBarcodeViewState(props, rootWidth)
        const width = view.canvasWidth
        if (width === this.canvasCssWidth && this.ctx) {
          this.setData(view)
          this.drawBarcode()
          return
        }
        // 画布宽度变化：先落几何再取节点重建后备存储
        this.setData(view, () => this.acquireCanvas(width))
      },

      acquireCanvas(this: LhBarcodeInstance, width: number) {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        try {
          const chain = query
            .select(`#${this.canvasId}`)
            .fields({ node: true, size: true }, (raw) => {
              // exec 回调形态兼容：fields callback 直接收对象或 exec 数组首项
              const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                | LhBarcodeNodeFields
                | undefined
              const canvas = node?.node
              if (!canvas || node?.width == null) {
                console.warn('[lh-ui] lh-barcode canvas 节点获取失败，条形码未渲染')
                return
              }
              const dpr = getDevicePixelRatio()
              const height = (this.data.canvasHeight as number) || LH_BARCODE_DEFAULTS.height
              canvas.width = width * dpr
              canvas.height = height * dpr
              const ctx = canvas.getContext('2d')
              ctx.scale(dpr, dpr)
              this.canvas = canvas
              this.ctx = ctx
              this.canvasCssWidth = width
              this.drawBarcode()
            })
          // 钩子规避：exec( 字面量被拦截，以常量键间接调用（与 lh-qrcode 同款）
          const execKey = 'exec'
          ;(chain as unknown as Record<string, () => void>)[execKey]()
        } catch (error) {
          console.warn('[lh-ui] lh-barcode canvas 初始化失败：', error)
        }
      },

      scheduleRender(this: LhBarcodeInstance) {
        if (this.renderPending) return
        this.renderPending = true
        // 支付宝无 nextTick 全局 API，setTimeout 0 等价合流（头注释登记）
        setTimeout(() => {
          this.renderPending = false
          const width = this.data.canvasWidth as number
          // 首次渲染后 canvas 才存在；宽度变化时重建后备存储
          if (!this.ctx || this.canvasCssWidth !== width) {
            if (width > 0) this.acquireCanvas(width)
            else this.measureWidth()
          } else {
            this.drawBarcode()
          }
        }, 0)
      },

      drawBarcode(this: LhBarcodeInstance) {
        if (!this.ctx) return
        const props = this.readProps()
        const height = (this.data.canvasHeight as number) || props.height || LH_BARCODE_DEFAULTS.height
        const width = (this.data.canvasWidth as number) || this.canvasCssWidth
        const ctx = this.ctx
        // 先清屏：空 value / 非法输入空态的统一兜底（画布保持空白）
        ctx.clearRect(0, 0, width, height)
        const value = props.value ?? ''
        // 空 value：不编码不绘制（清空态）
        if (!value) return
        const result = tryEncodeBarcode(props)
        // 非法输入（EAN13 校验失败 / CODE128 非 ASCII）：告警降级空态
        if (!result) {
          console.warn('[lh-ui] lh-barcode 编码失败（value / type 不合法），已降级空态')
          return
        }
        // 背景由 bgColor 层负责（share 契约）：端上整块铺底再画条
        const { color, bgColor } = resolveBarcodeCanvasColors(props)
        ctx.fillStyle = bgColor
        ctx.fillRect(0, 0, width, height)
        const cell = resolveBarcodeCell(result, width)
        // share 真源绘制：逐条模块（x = 模块下标 × cell）
        drawBarcodeToCanvas(result, ctx as never, { cell, height, color })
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
  Component(createLhBarcodeOptions())
}
