/**
 * lh-barcode 组件类型（消费 share core/barcode 契约）
 *
 * 一维条形码：CODE128（A/B/C 子集自动择优）与 EAN-13（含校验位）。
 * 编码结果为模块位数组（1=条/黑，0=空白/白），端上以 canvas 2d 形态
 * 出图（与 lh-qrcode 同口径；share 的 `__svg` 形态面向 web 端）。
 */

/** 编码制式 */
export type LhBarcodeType = 'CODE128' | 'EAN13'

/** Barcode Props（与 plus / uniapp / wxapp 同构） */
export interface LhBarcodeProps {
  /** 编码内容（EAN13 为 12 或 13 位数字，12 位自动补校验位、13 位校验不通过抛错） */
  value?: string
  /** 编码制式（默认 CODE128） */
  type?: LhBarcodeType
  /** 条高（px，默认 64） */
  height?: number
  /** 左右静区（模块数，默认 10） */
  margin?: number
  /** 前景色（条） */
  color?: string
  /** 背景色（空白） */
  bgColor?: string
  /** 底部可读数字 */
  showText?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * type / height / margin / showText 与 share 的 LH_BARCODE_DEFAULTS
 * 逐键同值（spec 反向断言）；color / bg-color 为 canvas 取色键，未传
 * （''）走 logic 的兜底常量（见 logic 头注释）。
 */
export const LH_BARCODE_DEFAULTS: Required<
  Pick<LhBarcodeProps, 'type' | 'height' | 'margin' | 'showText'>
> &
  Pick<LhBarcodeProps, 'value' | 'color' | 'bgColor'> = {
  value: '',
  type: 'CODE128',
  height: 64,
  margin: 10,
  color: '',
  bgColor: '',
  showText: false,
}
