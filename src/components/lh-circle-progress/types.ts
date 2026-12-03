/**
 * lh-circle-progress 组件类型（消费 share core/circle-progress 契约）
 *
 * 平台差异（登记）：
 * - **canvas 2d 形态**：小程序模板不支持 SVG（share circle-progress styles 的
 *   `__svg` / `__track` / `__arc` 三类面向 web 端），本端用 `<canvas type="2d">`
 *   消费同一份几何换算（share 的 drawCircleTrack / drawCircleArc 纯函数直绘，
 *   ctx 由 SelectorQuery node 通路注入——链路对齐本仓 lh-chart）。
 * - **format 不支持**：AXML 数据绑定不能传函数，`format` 属性仅占位声明
 *   （恒为 null），文案固定走 share 的 formatCircleText（取整百分号）。
 * - **canvas 取色限制**：canvas 2d 的 strokeStyle 不解析 var(--lh-*)，取色
 *   兜底见 logic.ts 的 LH_CIRCLE_PROGRESS_CANVAS_FALLBACK_COLORS 登记。
 */

/** 描边端点形状（与 share 同名类型对齐） */
export type LhCircleProgressLinecap = 'butt' | 'round' | 'square'

/** CircleProgress Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhCircleProgressProps {
  /** 进度百分比 0-100（受控；经 clampPercent 钳制） */
  modelValue?: number
  /** 环尺寸 px（直径） */
  size?: number
  /** 描边宽度 px */
  strokeWidth?: number
  /** 进度色：单色字符串或渐变色数组（数组首尾作渐变端点） */
  color?: string | string[]
  /** 轨道色（未传走 canvas 兜底常量，见 logic 登记） */
  trackColor?: string
  /** 顺时针（默认 true；false 时弧线逆时针推进） */
  clockwise?: boolean
  /** 起始角度（度，0 = 12 点钟方向，顺时针为正） */
  startAngle?: number
  /** 展示默认百分比文案 */
  showText?: boolean
  /** 文案格式化器（端上不支持函数属性，占位声明恒为 null，见头注释） */
  format?: null
  /** 描边端点形状（默认 round） */
  linecap?: LhCircleProgressLinecap
  /** 无障碍可达名称 */
  label?: string
}

/**
 * 默认值（properties 与单测的对齐基准；与 share 的
 * LH_CIRCLE_PROGRESS_DEFAULTS 逐键同值，spec 反向断言）
 */
export const LH_CIRCLE_PROGRESS_DEFAULTS: Required<
  Pick<LhCircleProgressProps, 'size' | 'strokeWidth' | 'clockwise' | 'startAngle' | 'showText' | 'linecap'>
> = {
  size: 120,
  strokeWidth: 6,
  clockwise: true,
  startAngle: 0,
  showText: true,
  linecap: 'round',
}
