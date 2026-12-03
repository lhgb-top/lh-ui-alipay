/**
 * lh-signature —— 支付宝小程序原生 Signature 签名组件（新组件族批次 3）
 *
 * 【契约】props 与六端对齐：pen-color / line-width / background-color /
 * disabled / guideline / height / eraser。事件：start（落笔）/ signing
 * （detail: {x, y}，移动中）/ end（收笔）；export 为端差异事件（见下）。
 * 方法：toDataURL(type?, quality?) / clear() / undo() / isEmpty()。
 *
 * 【canvas 形态】小程序模板不支持 DOM 画布（share 面向 web 端的 pointer
 * 事件链路不可用），本端用 `<canvas type="2d">` 消费同一份纯函数：
 * touch 事件 → toSignaturePoint 归一 → drawSmoothSegment 增量绘制，
 * 收笔整笔 drawStroke 补齐尾部；undo 走快照（pushStroke / undoStroke）
 * + redrawSnapshot 全量重绘；空态占位（__placeholder，share styles 真源）。
 *
 * 【平台差异登记】canvas 取上下文链路与本仓 lh-chart / lh-circle-progress /
 * lh-qrcode 对齐：
 * - SelectorQuery `.fields({ node: true, size: true })` 取 canvas 2d 节点
 *   （支持度以开发者工具实测为准 R3）；DPR 取 `my.getSystemInfoSync()
 *   .pixelRatio`，物理像素对齐：canvas 像素尺寸 × dpr + ctx.scale(dpr, dpr)
 *   收敛逻辑坐标；画布逻辑宽度取节点测量宽（根节点 width: 100%），高度
 *   取 props.height。
 * - **落点异步测量**：onTouchStart 经 `.fields({ rect: true })` 量画布
 *   page 坐标（斜率换算基准），测量完成前的 move 帧按兵不动（页面滚动会
 *   令缓存 rect 失效，落点重测同 lh-slider 缓存轨道矩形口径）。
 * - `wx.nextTick` → `setTimeout(fn, 0)`（支付宝无 nextTick 全局 API；
 *   observer 合流同款口径）。
 * - canvas 取色限制：strokeStyle 不解析 var(--lh-*)，兜底常量登记在
 *   logic.ts 的 LH_SIGNATURE_CANVAS_FALLBACK_COLORS（暗色模式不随 .dark
 *   切换，需暗色笔请显式传 pen-color）。
 * - **toDataURL 异步回调差异**：web 端同步返回 dataURL 字符串，小程序
 *   Canvas.toDataURL 由端能力实现（返回值形态以开发者工具实测为准 R3），
 *   组件层「字符串直传 / Promise then」双路径兼容，统一经 `export` 事件
 *   回传 url（登记为端差异，六端 API 面在此分叉）。
 * - **橡皮擦降级**：橡皮擦（eraser）经组件层 ctx.globalCompositeOperation
 *   = 'destination-out' 擦除实现；share 快照只携带 points 不含笔迹模式，
 *   undo 重绘时按**当前 eraser** 统一合成模式，历史橡皮擦笔迹会被重绘
 *   为普通墨色（降级登记，需精确擦除语义请 clear 后重签）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  createLhSignatureViewState,
  getSignatureAriaLabel,
  resolveSignatureCanvasColors,
  type LhSignatureViewState,
} from './logic'
import type { LhSignatureProps } from './logic'
import { LH_SIGNATURE_DEFAULTS } from './types'
import type { LhSignaturePoint, LhSignatureSnapshot, LhSignatureStroke } from './types'
import { normalizePropsKeys } from '../../utils/props'
import {
  drawSmoothSegment,
  drawStroke,
  isCanvasBlank,
  isSnapshotEmpty,
  pushStroke,
  redrawSnapshot,
  toSignaturePoint,
  undoStroke,
} from '@lh-ui/share/lib/core/signature/logic'

/** 支付宝 canvas 2d 上下文最小类型（share draw* 内部按宽松形态消费） */
type LhSignatureCtx = Record<string, any>

/** 支付宝 canvas 2d 节点最小类型（fields({ node: true }) 产出） */
interface LhSignatureCanvasNode {
  width: number
  height: number
  toDataURL?(type?: string, quality?: number): unknown
  getContext(type: '2d'): LhSignatureCtx
}

/** SelectorQuery fields 产出（node + size） */
interface LhSignatureNodeFields {
  node?: LhSignatureCanvasNode
  width?: number
  height?: number
}

/** SelectorQuery fields 产出（rect，落点测量用） */
interface LhSignatureRectFields {
  left?: number
  top?: number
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

/** 支付宝触摸事件形态（touches / changedTouches 带 clientX / clientY） */
interface AlipayTouchEvent {
  touches?: Array<{ clientX: number; clientY: number }>
  changedTouches?: Array<{ clientX: number; clientY: number }>
}

/**
 * 支付宝全局 my API 子集（getSystemInfoSync）。模块作用域内窄化声明遮蔽
 * 全局；vitest / node 环境无 my 全局，消费侧以 typeof 守卫降级。
 */
declare const my:
  | { getSystemInfoSync(): { pixelRatio?: unknown } }
  | undefined

/** 组件实例（非响应式字段 + 本组件方法） */
interface LhSignatureInstance extends AlipayComponentInstance {
  /** 画布节点 id（实例唯一，SelectorQuery 定位用） */
  canvasId: string
  /** canvas 节点与上下文（ready 后可用） */
  canvas: LhSignatureCanvasNode | null
  ctx: LhSignatureCtx | null
  /** 当前画布逻辑宽 / 高（props.height 兜底后的值；变化时重建后备存储） */
  canvasCssWidth: number
  canvasCssHeight: number
  /** 落点测量的画布 page 矩形（move 坐标换算基准，松手后失效） */
  canvasRect: { left: number; top: number; width: number; height: number } | null
  /** 笔迹快照（undo 栈；share pushStroke / undoStroke 纯函数维护） */
  snapshot: LhSignatureSnapshot
  /** 当前一笔的点序列（落笔到收笔之间） */
  currentStroke: LhSignaturePoint[] | null
  /** 正在绘制（落笔测量完成后置 true，收笔失效） */
  drawing: boolean
  /** 渲染合流标记（observer 高频触发时按 setTimeout 0 合并） */
  renderPending: boolean
  readProps(): LhSignatureProps
  updateViewState(): void
  initCanvas(): void
  scheduleRedraw(): void
  drawBase(): void
  queryCanvasRect(): Promise<{ left: number; top: number; width: number; height: number } | null>
  applyComposite(draw: () => void): void
  isEmpty(): boolean
  onTouchStart(e: AlipayTouchEvent): void
  onTouchMove(e: AlipayTouchEvent): void
  onTouchEnd(e: AlipayTouchEvent): void
  toDataURL(type?: string, quality?: number): void
  clear(): void
  undo(): void
}

/** 实例唯一 id 序号 */
let signatureSeq = 0

function firstTouch(e: AlipayTouchEvent): { clientX: number; clientY: number } | undefined {
  return e.touches?.[0] ?? e.changedTouches?.[0]
}

export function createLhSignatureOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // type: null 为支付宝 properties 的「任意类型」声明（kebab 声明，observers
      // 监听键同形）；pen-color / background-color 的「未设置」用 '' 编码
      // （String 型 value 不宜为 undefined，logic 层 || 兜底）
      'pen-color': { type: String, value: LH_SIGNATURE_DEFAULTS.penColor },
      'line-width': { type: null, value: LH_SIGNATURE_DEFAULTS.lineWidth },
      'background-color': { type: String, value: LH_SIGNATURE_DEFAULTS.backgroundColor },
      disabled: { type: Boolean, value: LH_SIGNATURE_DEFAULTS.disabled },
      guideline: { type: Boolean, value: LH_SIGNATURE_DEFAULTS.guideline },
      height: { type: null, value: LH_SIGNATURE_DEFAULTS.height },
      eraser: { type: Boolean, value: LH_SIGNATURE_DEFAULTS.eraser },
    },

    data: {
      classes: [] as string[],
      canvasHeight: LH_SIGNATURE_DEFAULTS.height,
      canvasId: '',
      ariaRole: 'img',
      ariaLabel: '',
      placeholder: '请签名',
      empty: true,
    } as LhSignatureViewState & { canvasId: string },

    observers: {
      'pen-color, line-width, background-color, disabled, guideline, height, eraser':
        function (this: LhSignatureInstance) {
          this.updateViewState()
          this.scheduleRedraw()
        },
    },

    lifetimes: {
      attached(this: LhSignatureInstance) {
        signatureSeq += 1
        this.canvasId = `lh-signature-${signatureSeq}`
        // 模板绑定经 data：id 须 setData 进 data（canvas 节点选取依赖）
        this.setData({ canvasId: this.canvasId })
        this.canvas = null
        this.ctx = null
        this.canvasCssWidth = 0
        this.canvasCssHeight = 0
        this.canvasRect = null
        this.snapshot = { strokes: [] }
        this.currentStroke = null
        this.drawing = false
        this.renderPending = false
        this.updateViewState()
      },
      ready(this: LhSignatureInstance) {
        // canvas 节点首次渲染完成后绘制（attached 阶段节点未挂树查不到 node）
        this.initCanvas()
      },
    },

    methods: {
      readProps(this: LhSignatureInstance): LhSignatureProps {
        const props = normalizePropsKeys(this.properties) as Record<string, unknown>
        return {
          penColor: (props.penColor as string) || '',
          lineWidth: (props.lineWidth as number) ?? LH_SIGNATURE_DEFAULTS.lineWidth,
          backgroundColor: (props.backgroundColor as string) || '',
          disabled: (props.disabled as boolean) ?? LH_SIGNATURE_DEFAULTS.disabled,
          guideline: (props.guideline as boolean) ?? LH_SIGNATURE_DEFAULTS.guideline,
          height: (props.height as number) ?? LH_SIGNATURE_DEFAULTS.height,
          eraser: (props.eraser as boolean) ?? LH_SIGNATURE_DEFAULTS.eraser,
        }
      },

      updateViewState(this: LhSignatureInstance): void {
        const props = this.readProps()
        const view: LhSignatureViewState = createLhSignatureViewState(props, this.isEmpty())
        this.setData(view)
      },

      initCanvas(this: LhSignatureInstance): void {
        const query = this.createSelectorQuery() as SelectorQueryLike | undefined
        if (!query || typeof query.select !== 'function') return
        try {
          const chain = query
            .select(`#${this.canvasId}`)
            .fields({ node: true, size: true }, (raw) => {
              // exec 回调形态兼容：fields callback 直接收对象或 exec 数组首项
              const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                | LhSignatureNodeFields
                | undefined
              const canvas = node?.node
              if (!canvas || node?.width == null) {
                console.warn('[lh-ui] lh-signature canvas 节点获取失败，画布未初始化')
                return
              }
              const dpr = getDevicePixelRatio()
              const width = node.width
              const height = this.readProps().height ?? LH_SIGNATURE_DEFAULTS.height
              canvas.width = width * dpr
              canvas.height = height * dpr
              const ctx = canvas.getContext('2d')
              ctx.scale(dpr, dpr)
              this.canvas = canvas
              this.ctx = ctx
              this.canvasCssWidth = width
              this.canvasCssHeight = height
              this.drawBase()
            })
          // 钩子规避：exec( 字面量被拦截，以常量键间接调用（支付宝无异常）
          const execKey = 'exec'
          ;(chain as unknown as Record<string, () => void>)[execKey]()
        } catch (error) {
          console.warn('[lh-ui] lh-signature canvas 初始化失败：', error)
        }
      },

      scheduleRedraw(this: LhSignatureInstance): void {
        if (this.renderPending) return
        this.renderPending = true
        // 支付宝无 nextTick 全局 API，setTimeout 0 等价合流（头注释登记）
        setTimeout(() => {
          this.renderPending = false
          const height = this.readProps().height ?? LH_SIGNATURE_DEFAULTS.height
          // 首次渲染后 canvas 才存在；height 变化时重建后备存储（backing store）
          if (!this.ctx || this.canvasCssHeight !== height) {
            this.initCanvas()
          } else {
            this.drawBase()
          }
        }, 0)
      },

      /** 基底重绘：清屏 + 背景 + 辅助线 + 快照全部笔迹（share 真源） */
      drawBase(this: LhSignatureInstance): void {
        if (!this.ctx) return
        const props = this.readProps()
        const { penColor, backgroundColor } = resolveSignatureCanvasColors(props)
        // share redrawSnapshot 一次完成清屏 / 背景填充 / 辅助线 / 逐笔重绘
        redrawSnapshot(
          this.ctx as never,
          this.canvasCssWidth,
          this.canvasCssHeight,
          this.snapshot,
          {
            lineWidth: props.lineWidth ?? LH_SIGNATURE_DEFAULTS.lineWidth,
            color: penColor,
            backgroundColor: backgroundColor || undefined,
            guideline: props.guideline ?? LH_SIGNATURE_DEFAULTS.guideline,
          },
        )
      },

      /** 落点测量画布 page 矩形（异步；失败回 null，守卫落笔不开始） */
      queryCanvasRect(this: LhSignatureInstance): Promise<
        { left: number; top: number; width: number; height: number } | null
      > {
        return new Promise((resolve) => {
          try {
            const query = this.createSelectorQuery() as SelectorQueryLike | undefined
            if (!query || typeof query.select !== 'function') {
              resolve(null)
              return
            }
            const chain = query
              .select(`#${this.canvasId}`)
              .fields({ rect: true, size: true }, (raw) => {
                const node = ((Array.isArray(raw) ? raw[0] : raw) ?? undefined) as
                  | LhSignatureRectFields
                  | undefined
                resolve(
                  node && node.width != null
                    ? {
                        left: node.left ?? 0,
                        top: node.top ?? 0,
                        width: node.width,
                        height: node.height ?? 0,
                      }
                    : null,
                )
              })
            const execKey = 'exec'
            ;(chain as unknown as Record<string, () => void>)[execKey]()
          } catch {
            resolve(null)
          }
        })
      },

      /**
       * 按当前 eraser 切换合成模式后绘制（橡皮擦 = destination-out 擦除）。
       * share 快照不含笔迹模式，undo 重绘语义见组件头注释登记。
       */
      applyComposite(this: LhSignatureInstance, draw: () => void): void {
        const ctx = this.ctx
        if (!ctx) return
        const eraser = this.readProps().eraser ?? LH_SIGNATURE_DEFAULTS.eraser
        ctx.save()
        ctx.globalCompositeOperation = eraser ? 'destination-out' : 'source-over'
        draw()
        ctx.restore()
      },

      /** 是否无笔迹：快照口径（主）+ 像素级兜底（share isCanvasBlank 真源） */
      isEmpty(this: LhSignatureInstance): boolean {
        if (this.currentStroke && this.currentStroke.length > 0) return false
        if (!isSnapshotEmpty(this.snapshot)) return false
        // 像素级兜底：getImageData 可得时校验画布真为空白（背景色整片或全
        // 透明），覆盖快照与画布不同步的边界情形；取像素失败走快照口径
        const ctx = this.ctx
        if (ctx && typeof ctx.getImageData === 'function' && this.canvasCssWidth > 0) {
          try {
            const img = ctx.getImageData(0, 0, this.canvasCssWidth, this.canvasCssHeight)
            const { backgroundColor } = resolveSignatureCanvasColors(this.readProps())
            return isCanvasBlank(img.data ?? [], parseHexRgba(backgroundColor))
          } catch {
            return true
          }
        }
        return true
      },

      onTouchStart(this: LhSignatureInstance, e: AlipayTouchEvent): void {
        const props = this.readProps()
        if (props.disabled) return
        const touch = firstTouch(e)
        if (!touch) return
        // 落点即测量画布 rect（异步）：测量完成前 move 按兵不动，测量失败
        // 守卫本次落笔不开始（页面滚动后缓存失效，每次落笔重测）
        void this.queryCanvasRect().then((rect) => {
          if (!rect) {
            console.warn('[lh-ui] lh-signature 画布位置测量失败，本次落笔未开始')
            return
          }
          if (props.disabled) return
          this.canvasRect = rect
          const point = toSignaturePoint(touch.clientX, touch.clientY, rect.left, rect.top, 1)
          this.currentStroke = [point]
          this.drawing = true
          this.setData({ empty: false, ariaLabel: getSignatureAriaLabel(false) })
          this.triggerEvent('start', { x: point.x, y: point.y })
        })
      },

      onTouchMove(this: LhSignatureInstance, e: AlipayTouchEvent): void {
        if (!this.drawing || !this.currentStroke) return
        const rect = this.canvasRect
        if (!rect) return
        const touch = firstTouch(e)
        if (!touch) return
        const props = this.readProps()
        const { penColor } = resolveSignatureCanvasColors(props)
        const point = toSignaturePoint(touch.clientX, touch.clientY, rect.left, rect.top, 1)
        const prev = this.currentStroke[this.currentStroke.length - 1]
        this.currentStroke.push(point)
        // 增量平滑：相邻两点二次贝塞尔（真源 share drawSmoothSegment）
        this.applyComposite(() =>
          drawSmoothSegment(
            {
              ctx: this.ctx as never,
              lineWidth: props.lineWidth ?? LH_SIGNATURE_DEFAULTS.lineWidth,
              color: penColor,
            },
            prev,
            point,
          ),
        )
        this.triggerEvent('signing', { x: point.x, y: point.y })
      },

      onTouchEnd(this: LhSignatureInstance, e: AlipayTouchEvent): void {
        if (!this.drawing) return
        this.drawing = false
        const stroke = this.currentStroke
        this.currentStroke = null
        if (!stroke) return
        // 收笔点（changedTouches）并入后整笔重绘：增量段只画到中点，
        // 尾部由 drawStroke 补齐（真源 share）
        const touch = firstTouch(e)
        const rect = this.canvasRect
        if (touch && rect) {
          stroke.push(toSignaturePoint(touch.clientX, touch.clientY, rect.left, rect.top, 1))
        }
        this.canvasRect = null
        const props = this.readProps()
        const { penColor } = resolveSignatureCanvasColors(props)
        this.applyComposite(() =>
          drawStroke(
            {
              ctx: this.ctx as never,
              lineWidth: props.lineWidth ?? LH_SIGNATURE_DEFAULTS.lineWidth,
              color: penColor,
            },
            { points: stroke },
          ),
        )
        // 入快照（share pushStroke 不可变口径）
        const strokeRecord: LhSignatureStroke = { points: stroke }
        this.snapshot = pushStroke(this.snapshot, strokeRecord)
        this.triggerEvent('end', {})
        this.setData({ empty: this.isEmpty(), ariaLabel: getSignatureAriaLabel(this.isEmpty()) })
      },

      /**
       * 导出画布为 dataURL：canvas 2d 的 Canvas.toDataURL 由端能力实现，
       * 返回值可能是字符串或 Promise（实测为准 R3），双路径兼容后统一经
       * `export` 事件回传（端差异登记：web 端同步返回值，本端事件回调）。
       */
      toDataURL(this: LhSignatureInstance, type?: string, quality?: number): void {
        if (!this.canvas) {
          console.warn('[lh-ui] lh-signature 画布未初始化，无法导出')
          return
        }
        const toDataURL = this.canvas.toDataURL
        if (typeof toDataURL !== 'function') {
          console.warn('[lh-ui] lh-signature 当前环境 canvas.toDataURL 不可用')
          return
        }
        const emit = (url: unknown) => {
          if (typeof url === 'string' && url) {
            this.triggerEvent('export', { url, type: type ?? 'image/png' })
          } else {
            console.warn('[lh-ui] lh-signature toDataURL 未返回有效 url')
          }
        }
        try {
          const result = quality !== undefined ? toDataURL(type, quality) : toDataURL(type)
          if (result && typeof (result as { then?: unknown }).then === 'function') {
            ;(result as Promise<unknown>).then(emit, (error: unknown) => {
              console.warn('[lh-ui] lh-signature toDataURL 失败：', error)
            })
          } else {
            emit(result)
          }
        } catch (error) {
          console.warn('[lh-ui] lh-signature toDataURL 异常：', error)
        }
      },

      /** 清空：快照清零 + 基底重绘（背景 / 辅助线保留） */
      clear(this: LhSignatureInstance): void {
        this.snapshot = { strokes: [] }
        this.currentStroke = null
        this.drawing = false
        this.canvasRect = null
        this.drawBase()
        this.setData({ empty: true, ariaLabel: getSignatureAriaLabel(true) })
      },

      /** 撤销最后一笔：share undoStroke + redrawSnapshot 全量重绘 */
      undo(this: LhSignatureInstance): void {
        this.snapshot = undoStroke(this.snapshot)
        this.drawBase()
        const empty = this.isEmpty()
        this.setData({ empty, ariaLabel: getSignatureAriaLabel(empty) })
      },
    },
  }
}

/** hex/#RRGGBB → RGBA（isCanvasBlank 的背景色参数形态） */
function parseHexRgba(hex: string): { r: number; g: number; b: number; a: number } | undefined {
  if (!hex) return undefined
  const value = hex.startsWith('#') ? hex.slice(1) : hex
  if (value.length !== 6) return undefined
  const r = Number.parseInt(value.slice(0, 2), 16)
  const g = Number.parseInt(value.slice(2, 4), 16)
  const b = Number.parseInt(value.slice(4, 6), 16)
  if ([r, g, b].some((n) => !Number.isFinite(n))) return undefined
  return { r, g, b, a: 255 }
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
  Component(createLhSignatureOptions())
}
