/**
 * lh-progress 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp / wxapp 的 Progress props 对齐：percentage / type /
 * status / color / strokeWidth / width / showText。share 的 clampPercent /
 * resolveStatus / getProgressClassNames / getProgressColor / formatPercentText
 * 是真源。
 *
 * 【端内差异】color 不支持函数形态（AXML 数据绑定不能传函数），仅接受字符串；
 * format（自定义文字格式化函数）同理不支持，文字固定走 share 的
 * formatPercentText（百分比取整）。aria-value* 属性小程序 view 支持度未实测，
 * 仅根节点写 aria-role="progressbar"。
 *
 * 【2026-11-05 circle canvas 2d 升级（替代原「circle 降级 line」登记）】端上虽无
 * SVG 模板标签，但支付宝 canvas 2d（<canvas type="2d"> + node.getContext）可承载
 * 环形进度：type='circle' 根节点挂 share 的 --circle 修饰类，canvas 绘底环 + 进度弧
 * （弧度/弧长参数 getCircleDashArray 纯函数产出，spec 直测）；line 全逻辑零改动。
 *
 * 【canvas 取色限制】canvas 2d 的 strokeStyle 只接受具体色值，不解析 var(--lh-*)：
 * props.color 显式色优先；未设置时按 resolved status 取
 * LH_PROGRESS_CANVAS_FALLBACK_COLORS 常量（值与 share theme 亮色令牌逐一对应，
 * 见常量头注释）。暗色模式下 canvas 弧色不随 .dark 切换（canvas 无法读 CSS 变量，
 * 端能力限制；如需暗色弧色请显式传 color）。
 */
import {
  clampPercent,
  formatPercentText,
  getCircleCircumference,
  getProgressClassNames,
  getProgressColor,
  resolveStatus,
} from '@lh-ui/share/lib/core/progress/logic'
import type { LhProgressStatus, LhProgressType } from '@lh-ui/share/lib/core/progress/types'
import { styleToString } from '../../utils/props'

/** progress 组件的属性 */
export interface LhProgressProps {
  /** 进度百分比（0-100，经 clampPercent 钳制） */
  percentage: number
  /** 类型（circle 走 canvas 2d 环，见 circle canvas 升级登记） */
  type: LhProgressType
  /** 状态（normal 由 percentage>=100 自动推导为 success） */
  status: LhProgressStatus
  /** 进度条颜色（字符串；函数形态端上不支持） */
  color: string
  /** 线条宽度（line 为高度 px，circle 为描边宽度） */
  strokeWidth: number
  /** circle 画布宽度（line 形态不消费，保留声明对齐 API） */
  width: number
  /** 是否展示文字 */
  showText: boolean
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_PROGRESS_DEFAULTS: LhProgressProps = {
  percentage: 0,
  type: 'line',
  status: 'normal',
  color: '',
  strokeWidth: 6,
  width: 126,
  showText: true,
}

/** 钳制后的百分比（share 真源） */
export function getClampedPercent(props: LhProgressProps): number {
  return clampPercent(props.percentage)
}

/** 推导最终状态（100 自动 success） */
export function getResolvedStatus(props: LhProgressProps): LhProgressStatus {
  return resolveStatus(getClampedPercent(props), props.status)
}

/** 计算 class 列表（circle 走 share --circle 修饰类，line 语义零改动） */
export function getProgressClasses(props: LhProgressProps): string[] {
  return getProgressClassNames({
    type: props.type,
    status: getResolvedStatus(props),
    showText: props.showText,
    strokeWidth: props.strokeWidth,
    width: props.width,
  })
}

/** 进度条文字（端上固定取整百分比） */
export function getProgressText(props: LhProgressProps): string {
  return formatPercentText(getClampedPercent(props))
}

/** 已填充段的内联 style 字符串（宽度百分比 + 背景色） */
export function getProgressBarStyle(props: LhProgressProps): string {
  const resolved = getResolvedStatus(props)
  const background = getProgressColor(resolved, props.color || undefined, getClampedPercent(props))
  return styleToString({
    width: `${getClampedPercent(props)}%`,
    'background-color': background,
  })
}

/**
 * circle 画布绘制参数（getCircleDashArray 产出，spec 直测）
 *
 * 起止角约定与 plus 的 SVG 环对齐：起始角 -π/2（12 点钟方向，plus 用
 * rotate(-90deg) 实现），终止角随百分比顺时针推进；半径保证描边不出画布。
 */
export interface LhProgressCircleDash {
  /** 圆心 x（画布边长的一半） */
  cx: number
  /** 圆心 y（画布边长的一半） */
  cy: number
  /** 描边半径（(size - strokeWidth) / 2） */
  radius: number
  /** 起始弧度（-π/2，12 点钟方向） */
  startAngle: number
  /** 终止弧度（start + 2π × 钳制百分比） */
  endAngle: number
  /** 整圈弧长 px（share getCircleCircumference 真源） */
  circumference: number
  /** 进度弧长 px（与 line 的宽度百分比同口径；0% 起止角重合不描弧） */
  progressLength: number
}

/**
 * circle 环形参数纯函数（percent 钳制后换算起止角与弧长）
 *
 * @param percent 进度百分比（0-100，越界由 share clampPercent 钳制）
 * @param size 画布边长 px（props.width）
 * @param strokeWidth 描边宽度 px（缺省取 LH_PROGRESS_DEFAULTS.strokeWidth）
 */
export function getCircleDashArray(
  percent: number,
  size: number,
  strokeWidth: number = LH_PROGRESS_DEFAULTS.strokeWidth,
): LhProgressCircleDash {
  const clamped = clampPercent(percent)
  const startAngle = -Math.PI / 2
  const sweep = (clamped / 100) * Math.PI * 2
  const circumference = getCircleCircumference(size, strokeWidth)
  return {
    cx: size / 2,
    cy: size / 2,
    radius: (size - strokeWidth) / 2,
    startAngle,
    endAngle: startAngle + sweep,
    circumference,
    progressLength: (clamped / 100) * circumference,
  }
}

/**
 * canvas 取色兜底常量（亮色令牌值）
 *
 * canvas 2d 的 strokeStyle 不解析 var(--lh-*)（见头注释「canvas 取色限制」），
 * 未显式传 color 时按 resolved status 取下列常量；值与 share theme 亮色令牌
 * 一一对应（--lh-primary-color: #2B4C7C / --lh-success-color: #5B8C5A /
 * --lh-warning-color: #C4A35A / --lh-danger-color: #B23A3A /
 * 轨道 --lh-bg-color-disabled: #EDE8E0）。暗色模式不随 .dark 切换。
 */
export const LH_PROGRESS_CANVAS_FALLBACK_COLORS: Record<LhProgressStatus | 'track', string> = {
  normal: '#2B4C7C',
  success: '#5B8C5A',
  warning: '#C4A35A',
  exception: '#B23A3A',
  track: '#EDE8E0',
}

/** canvas 绘制用色（strokeStyle 只认具体色值，见头注释「canvas 取色限制」） */
export function getProgressCanvasColors(props: LhProgressProps): {
  track: string
  value: string
} {
  return {
    track: LH_PROGRESS_CANVAS_FALLBACK_COLORS.track,
    value:
      (typeof props.color === 'string' && props.color) ||
      LH_PROGRESS_CANVAS_FALLBACK_COLORS[getResolvedStatus(props)],
  }
}
