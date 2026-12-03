/**
 * lh-qrcode 组件逻辑胶水（引 share core/qrcode 纯函数）
 *
 * 编码链路（UTF-8 字节模式 → Reed-Solomon 纠错 → 掩码择优 → 矩阵）真源在
 * share core/qrcode（core 单测唯一一份在 share 仓）；本层只做视图状态映射：
 * 把端侧 props 预算成 axml 可直接绑定的形态（axml 无法调函数，根类名 /
 * aria / 画布尺寸必须在此算好），单模块像素边长（cell）换算，以及 canvas
 * 取色兜底（canvas 不解析 var(--lh-*)，见下方常量登记）。
 */
import type { LhQrcodeMatrix } from '@lh-ui/share/lib/core/qrcode/types'
import type { LhQrcodeProps } from './types'
import { LH_QRCODE_DEFAULTS } from './types'

export type { LhQrcodeProps } from './types'

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhQrcodeViewState {
  [key: string]: unknown
  /** 根类名（恒 lh-qrcode） */
  classes: string[]
  /** 画布边长 px（canvas 内联宽高与逻辑坐标基准） */
  canvasSize: number
  /** 无障碍角色（恒 img） */
  ariaRole: string
  /** 无障碍可达名称（label 未传时以截断 value 兜底语义） */
  ariaLabel: string
}

/**
 * canvas 取色兜底常量（亮色令牌值）
 *
 * canvas 2d 的 fillStyle 只接受具体色值，不解析 var(--lh-*)（端能力限制）：
 * color / bg-color 未显式传入时取下列常量；值与 share theme 亮色令牌一一
 * 对应（--lh-text-primary: #1D2129 / --lh-bg-color: #FFFFFF）。暗色模式下
 * canvas 码色不随 .dark 切换，需暗色码请显式传 color。
 */
export const LH_QRCODE_CANVAS_FALLBACK_COLORS: { color: string; bgColor: string } = {
  color: '#1D2129',
  bgColor: '#FFFFFF',
}

/** aria 兜底语义的 value 截断长度（超出补省略号） */
const ARIA_VALUE_MAX = 32

/**
 * canvas 绘制用色（fillStyle 只认具体色值，见常量头注释）
 *
 * color / bg-color 未传或为空串取兜底常量（与亮色令牌同源）。
 */
export function resolveQrcodeCanvasColors(
  props: LhQrcodeProps,
): { color: string; bgColor: string } {
  return {
    color: props.color || LH_QRCODE_CANVAS_FALLBACK_COLORS.color,
    bgColor: props.bgColor || LH_QRCODE_CANVAS_FALLBACK_COLORS.bgColor,
  }
}

/**
 * 单模块像素边长：画布边长 /（矩阵每边模块数 + 两侧静默区）
 *
 * purity：纯函数消费 share 的 LhQrcodeMatrix，组件绘制与单测共用同一份
 * 换算（level / version / margin 透传断言经此落到具体像素坐标）。
 */
export function resolveQrcodeCell(matrix: LhQrcodeMatrix, canvasSize: number): number {
  const total = matrix.size + matrix.margin * 2
  return total > 0 ? canvasSize / total : 0
}

/**
 * 无障碍可达名称：label 优先，未传时以截断 value 兜底（二维码无文字内容，
 * aria-label 需承载码值语义，否则读屏只得到「图片」）。
 */
export function getQrcodeAriaLabel(props: LhQrcodeProps): string {
  if (props.label) return props.label
  const value = props.value ?? ''
  if (!value) return ''
  return value.length > ARIA_VALUE_MAX
    ? `${value.slice(0, ARIA_VALUE_MAX)}…`
    : value
}

/**
 * 构建根视图状态：根类名 / 画布尺寸 / aria。
 */
export function createLhQrcodeViewState(props: LhQrcodeProps): LhQrcodeViewState {
  const size = props.size ?? LH_QRCODE_DEFAULTS.size
  return {
    classes: ['lh-qrcode'],
    canvasSize: size,
    ariaRole: 'img',
    ariaLabel: getQrcodeAriaLabel(props),
  }
}
