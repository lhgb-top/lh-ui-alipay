/**
 * lh-qrcode 组件类型（消费 share core/qrcode 契约）
 *
 * 平台差异（登记）：
 * - **canvas 2d 形态**：share styles 的 `__svg`（web 三端）/ `__img`
 *   （静态兜底）面向 web 端，本端用 `<canvas type="2d">` 消费同一份
 *   编码矩阵（share 的 `drawQrcodeToCanvas` 纯函数直绘，ctx 由
 *   SelectorQuery node 通路注入——链路对齐本仓 lh-chart / lh-circle-progress）。
 * - **canvas 取色限制**：canvas 2d 的 fillStyle 只接受具体色值，不解析
 *   `var(--lh-*)`（端能力限制），取色兜底见 logic.ts 的
 *   LH_QRCODE_CANVAS_FALLBACK_COLORS 登记（暗色模式下 canvas 前景色不随
 *   `.dark` 切换，需暗色码请显式传 color）。
 * - **mask 不开放**：share 编码选项的 mask（掩码）为内部择优参数，六端
 *   契约的 props 面不暴露，端上固定走惩罚分数自动择优。
 */

/** 纠错级别（与 share 同名类型对齐） */
export type LhQrcodeEccLevel = 'L' | 'M' | 'Q' | 'H'

/** Qrcode Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhQrcodeProps {
  /** 编码文本（UTF-8，支持中文；空串 / 未传 = 空态清空） */
  value?: string
  /** 纠错级别（默认 M） */
  level?: LhQrcodeEccLevel
  /** 版本 1-40（0 = 自动选最小可容纳版本） */
  version?: number
  /** 静默区（外边距）模块数（默认 4） */
  margin?: number
  /** 前景色（模块色；未传走 canvas 兜底常量，见 logic 登记） */
  color?: string
  /** 背景色（未传走 canvas 兜底常量，见 logic 登记） */
  bgColor?: string
  /** 尺寸 px（渲染画布边长） */
  size?: number
  /** 无障碍可达名称 */
  label?: string
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * level / version / margin 与 share 的 LH_QRCODE_DEFAULTS 逐键同值
 * （spec 反向断言）；size 为端上渲染默认（share 编码选项不含尺寸，
 * 120px 与 share styles 的 --lh-qrcode-size 令牌同值）。
 */
export const LH_QRCODE_DEFAULTS: Required<
  Pick<LhQrcodeProps, 'level' | 'version' | 'margin' | 'size'>
> = {
  level: 'M',
  version: 0,
  margin: 4,
  size: 120,
}
