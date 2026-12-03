/**
 * lh-signature 组件类型（消费 share core/signature 契约）
 *
 * 平台差异（登记）：
 * - **canvas 2d 形态**：share 的 Signature 面向 web 端时走 pointer 事件 +
 *   DOM 画布；本端用 `<canvas type="2d">` 消费同一份纯函数（drawSmoothSegment /
 *   drawStroke / redrawSnapshot …），触控坐标由端侧 onTouchStart/Move/End
 *   归一为 LhSignaturePoint 后喂入（链路对齐本仓 lh-chart /
 *   lh-circle-progress / lh-qrcode）。
 * - **canvas 取色限制**：canvas 2d 的 strokeStyle 不解析 `var(--lh-*)`
 *   （端能力限制），pen-color / background-color 未传时取 logic 层登记的
 *   兜底常量（与亮色令牌同源）。
 * - **toDataURL 异步回调差异**：web 端 toDataURL 同步返回 dataURL 字符串，
 *   小程序 Canvas.toDataURL 由端能力实现（返回值形态以开发者工具实测为准，
 *   R3），组件层以「字符串直传 / Promise then」双路径兼容，统一经
 *   `export` 事件回传 url（登记为端差异）。
 */

/** 笔迹点（与 share 同名类型对齐） */
export type LhSignaturePoint = { x: number; y: number; t?: number }

/** 一笔的连续点序列 */
export type LhSignatureStroke = { points: LhSignaturePoint[] }

/** 画布数据快照（undo 栈的最小单元） */
export type LhSignatureSnapshot = { strokes: LhSignatureStroke[] }

/** Signature Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhSignatureProps {
  /** 笔色（未传走 canvas 兜底常量，见 logic 登记） */
  penColor?: string
  /** 线宽（默认 3） */
  lineWidth?: number
  /** 背景色（未传画布透明） */
  backgroundColor?: string
  /** 禁用绘制 */
  disabled?: boolean
  /** 辅助线（基准线） */
  guideline?: boolean
  /** 画布高度 px（默认 200） */
  height?: number
  /** 橡皮擦模式（擦除路径） */
  eraser?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * lineWidth / disabled / guideline / height / eraser 与 share 的
 * LH_SIGNATURE_DEFAULTS 逐键同值（spec 反向断言）；pen-color /
 * background-color 为端上「未设置」哨兵（String 型 property 不宜为
 * undefined，统一空串编码，消费侧 || 兜底）。
 */
export const LH_SIGNATURE_DEFAULTS: Required<
  Pick<LhSignatureProps, 'lineWidth' | 'disabled' | 'guideline' | 'height' | 'eraser'>
> & { penColor: string; backgroundColor: string } = {
  penColor: '',
  backgroundColor: '',
  lineWidth: 3,
  disabled: false,
  guideline: false,
  height: 200,
  eraser: false,
}
