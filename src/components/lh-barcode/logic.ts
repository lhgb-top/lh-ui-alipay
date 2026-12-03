/**
 * lh-barcode 组件逻辑胶水（引 share core/barcode 纯函数）
 *
 * 【契约】与各端 Barcode props 对齐：value / type（CODE128 / EAN13）/
 * height / margin / color / bg-color / show-text。无事件，纯展示。
 * share 的 encodeBarcode（编码入口，EAN13 12 位补校验位 / 13 位校验
 * 不通过抛错、CODE128 非 ASCII 抛错）、drawBarcodeToCanvas（模块位 →
 * canvas 条纹绘制）、countBarcodeDarkModules 是编码与绘制真源。
 *
 * 【平台差异登记】
 * - **canvas 2d 形态**：share styles 的 `__svg`（web 三端）面向 web 端，
 *   本端用 `<canvas type="2d">` 消费同一份模块位数组（与 lh-qrcode 同
 *   口径）：根容器 `.lh-barcode` 经 SelectorQuery boundingClientRect
 *   测量可用宽度（CanvasLogicalWidth），条模块边长 cell =
 *   宽度 / 模块总数；测量失败（无 query / 宽度 0）回退
 *   LH_BARCODE_FALLBACK_CELL（2px / 模块）的定宽形态（降级路径必须保留）；
 *   DPR 物理像素对齐（画布像素尺寸 × dpr + ctx.scale）。
 * - **canvas 取色限制**：fillStyle 不解析 `var(--lh-*)`（端能力限制），
 *   color / bg-color 未传时取 LH_BARCODE_CANVAS_FALLBACK_COLORS（与亮色
 *   令牌一一对应，同 lh-qrcode 登记）；暗色模式下 canvas 码色不随
 *   `.dark` 切换，需暗色码请显式传 color。
 * - **背景绘制**：share drawBarcodeToCanvas 只画条（1）不画空（0），
 *   背景由 bgColor 层负责（share 头注释契约）——端上在绘制前以
 *   fillRect 整块铺 bgColor 落地。
 * - 可读文字为独立 `<text>` 节点（share styles 的 `__text`，等宽字体
 *   令牌形态），不进画布（EAN13 的校验位文本由 share encodeBarcode
 *   的 result.text 承载）。
 */
import { encodeBarcode } from '@lh-ui/share/lib/core/barcode/logic'
import type { LhBarcodeEncodeResult } from '@lh-ui/share/lib/core/barcode/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import type { LhBarcodeProps } from './types'
import { LH_BARCODE_DEFAULTS } from './types'

export type { LhBarcodeProps } from './types'

/** 测量失败 / 宽度未知时的回退模块边长（px / 模块） */
export const LH_BARCODE_FALLBACK_CELL = 2

/** aria 兜底语义的 value 截断长度（超出补省略号） */
const ARIA_VALUE_MAX = 32

/**
 * canvas 取色兜底常量（亮色令牌值）
 *
 * canvas 2d 的 fillStyle 只接受具体色值，不解析 `var(--lh-*)`（端能力
 * 限制）：color / bg-color 未显式传入时取下列常量；值与 share theme
 * 亮色令牌一一对应（--lh-text-primary: #1D2129 / --lh-bg-color: #FFFFFF）。
 * 暗色模式下 canvas 码色不随 .dark 切换，需暗色码请显式传 color。
 */
export const LH_BARCODE_CANVAS_FALLBACK_COLORS: { color: string; bgColor: string } = {
  color: '#1D2129',
  bgColor: '#FFFFFF',
}

/** 编码安全包装：非法输入（EAN13 校验失败 / CODE128 非 ASCII）返回 null（组件层降级空态） */
export function tryEncodeBarcode(
  props: LhBarcodeProps,
): LhBarcodeEncodeResult | null {
  const value = props.value ?? ''
  if (!value) return null
  try {
    return encodeBarcode(value, {
      type: props.type ?? LH_BARCODE_DEFAULTS.type,
      margin: props.margin ?? LH_BARCODE_DEFAULTS.margin,
    })
  } catch {
    return null
  }
}

/** canvas 绘制用色（fillStyle 只认具体色值，见常量头注释） */
export function resolveBarcodeCanvasColors(
  props: LhBarcodeProps,
): { color: string; bgColor: string } {
  return {
    color: props.color || LH_BARCODE_CANVAS_FALLBACK_COLORS.color,
    bgColor: props.bgColor || LH_BARCODE_CANVAS_FALLBACK_COLORS.bgColor,
  }
}

/**
 * 条模块像素边长：画布逻辑宽 / 模块总数（含静区）
 *
 * purity：纯函数消费 share 编码结果的 modules，组件绘制与单测共用
 * 同一份换算（type / margin 透传断言经此落到具体像素坐标）。
 */
export function resolveBarcodeCell(result: LhBarcodeEncodeResult, canvasWidth: number): number {
  return result.modules > 0 ? canvasWidth / result.modules : 0
}

/** 无障碍可达名称：码值截断兜底，空值取 locales 的「条形码」语义 */
export function getBarcodeAriaLabel(props: LhBarcodeProps): string {
  const value = props.value ?? ''
  if (value.length > ARIA_VALUE_MAX) return `${value.slice(0, ARIA_VALUE_MAX)}…`
  return value || lhlocale.t('ariaLabels.barcode', '条形码')
}

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhBarcodeViewState {
  [key: string]: unknown
  /** 根类名（恒 lh-barcode） */
  classes: string[]
  /** 画布逻辑宽 px（测量值或定宽回退；内联宽高基准） */
  canvasWidth: number
  /** 画布逻辑高 px（= 条高） */
  canvasHeight: number
  /** 模块总数（含静区；cell 换算与定宽回退基准） */
  modules: number
  /** 可读文字（EAN13 为 13 位数字；CODE128 为原文） */
  codeText: string
  /** 是否渲染可读文字节点 */
  showText: boolean
  /** 无障碍角色（恒 img） */
  ariaRole: string
  /** 无障碍可达名称 */
  ariaLabel: string
}

/**
 * 构建根视图状态：根类名 / 画布几何 / 可读文字 / aria。
 *
 * 画布宽度优先取测量值（rootWidth > 0），否则定宽回退
 * （modules × LH_BARCODE_FALLBACK_CELL）；编码失败 / 空值 → 空态
 * （modules 0、画布仍按条高占位，组件层清屏）。
 */
export function createLhBarcodeViewState(
  props: LhBarcodeProps,
  rootWidth = 0,
): LhBarcodeViewState {
  const height = props.height ?? LH_BARCODE_DEFAULTS.height
  const result = tryEncodeBarcode(props)
  const modules = result?.modules ?? 0
  const canvasWidth =
    rootWidth > 0
      ? rootWidth
      : modules * LH_BARCODE_FALLBACK_CELL || LH_BARCODE_FALLBACK_CELL
  return {
    classes: ['lh-barcode'],
    canvasWidth,
    canvasHeight: height,
    modules,
    codeText: result?.text ?? '',
    showText: props.showText ?? LH_BARCODE_DEFAULTS.showText,
    ariaRole: 'img',
    ariaLabel: getBarcodeAriaLabel(props),
  }
}
