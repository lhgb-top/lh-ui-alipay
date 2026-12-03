/**
 * lh-watermark 组件类型（消费 share core/watermark 的换算语义）
 *
 * 平台差异（登记）：本端统一 CSS 网格平铺形态（无 canvas tile，
 * 同 uniapp / wxapp 口径）——view 网格单元 + transform rotate 平铺。
 */

/** Watermark Props（与 plus / uniapp 同构；alipay props 可选即未传） */
export interface LhWatermarkProps {
  content?: string
  image?: string
  opacity?: number
  rotate?: number
  gapX?: number
  gapY?: number
  fontSize?: number
  fontColor?: string
  zIndex?: number
  fullscreen?: boolean
  disabled?: boolean
}

export const LH_WATERMARK_DEFAULTS: Required<
  Pick<LhWatermarkProps, 'opacity' | 'rotate' | 'gapX' | 'fullscreen' | 'disabled'>
> = {
  opacity: 0.15,
  rotate: -22,
  gapX: 100,
  fullscreen: false,
  disabled: false,
}

/** 网格平铺单元（axml 列表绑定） */
export interface LhWatermarkCell {
  /** 唯一键 */
  key: string
  /** 内联定位样式（left/top + 尺寸） */
  cellStyle: string
}
