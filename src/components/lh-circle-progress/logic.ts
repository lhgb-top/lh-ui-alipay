/**
 * lh-circle-progress 组件逻辑胶水（引 share core/circle-progress 纯函数）
 *
 * 真源在 share core/circle-progress：几何换算（半径 / 圆心 / 周长 / 扫描角 /
 * 旋转角）、颜色归一、文案格式化、根类名与 aria 属性包、canvas 2d 绘制
 * （drawCircleTrack / drawCircleArc，与 web 端共用同一份绘制代码）。
 * 本层只做视图状态映射：把端侧 props 预算成 axml 可直接绑定的形态
 * （axml 无法调函数，类名 / 文案 / aria / 画布尺寸必须在此算好），
 * 以及 canvas 取色兜底（canvas 不解析 var(--lh-*)，见下方常量登记）。
 */
import {
  clampPercent,
  formatCircleText,
  getCircleProgressAria,
  getCircleProgressClassNames,
  resolveCircleColors,
} from '@lh-ui/share/lib/core/circle-progress/logic'
import type { LhCircleProgressProps } from './types'
import { LH_CIRCLE_PROGRESS_DEFAULTS } from './types'

export type { LhCircleProgressProps } from './types'

/** 根视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhCircleProgressViewState {
  [key: string]: unknown
  /** 根类名（lh-circle-progress [+ --no-text]） */
  classes: string[]
  /** 环内文案（取整百分号；format 端上不支持，见 types 头注释） */
  text: string
  /** 是否展示文案（a:if 开关；--no-text 修饰类同时兜底隐藏） */
  showText: boolean
  /** 画布边长 px（canvas 内联宽高与逻辑坐标基准） */
  canvasSize: number
  /** 无障碍角色（share getCircleProgressAria 产出，恒 progressbar） */
  ariaRole: string
  /** 当前进度值（0-100，已钳制） */
  ariaValueNow: number
  /** 值域下限（恒 0） */
  ariaValueMin: number
  /** 值域上限（恒 100） */
  ariaValueMax: number
  /** 无障碍可达名称（label 未传时为空串） */
  ariaLabel: string
}

/**
 * canvas 取色兜底常量（亮色令牌值）
 *
 * canvas 2d 的 strokeStyle 只接受具体色值，不解析 var(--lh-*)（端能力限制，
 * 与 lh-progress 同款登记）：color / track-color 未显式传入时取下列常量；
 * 值与 share theme 亮色令牌一一对应（--lh-primary-color: #2B4C7C /
 * 轨道 --lh-bg-color-disabled: #EDE8E0）。暗色模式下 canvas 弧色不随
 * .dark 切换，需暗色弧色请显式传 color。
 */
export const LH_CIRCLE_PROGRESS_CANVAS_FALLBACK_COLORS: { arc: string; track: string } = {
  arc: '#2B4C7C',
  track: '#EDE8E0',
}

/**
 * canvas 绘制用色（strokeStyle 只认具体色值，见常量头注释）
 *
 * color 支持单色 / 渐变色组（resolveCircleColors 归一：单色 → [c]，
 * 数组去空；未传或解析后为空取兜底弧色）。
 */
export function resolveCircleCanvasColors(
  props: LhCircleProgressProps,
): { track: string; arc: string[] } {
  const resolved = resolveCircleColors(props.color)
  const arc =
    resolved.colors.length > 0
      ? resolved.colors
      : [LH_CIRCLE_PROGRESS_CANVAS_FALLBACK_COLORS.arc]
  const track = props.trackColor || LH_CIRCLE_PROGRESS_CANVAS_FALLBACK_COLORS.track
  return { track, arc }
}

/**
 * 构建根视图状态：类名 / 文案 / 画布尺寸 / aria。
 *
 * 百分比统一经 share clampPercent 钳制（0-100），视图层与 canvas 绘制
 * 同一份钳制值，文案与 aria-valuenow 不会漂移。
 */
export function createLhCircleProgressViewState(
  props: LhCircleProgressProps,
): LhCircleProgressViewState {
  const percent = clampPercent(props.modelValue ?? 0)
  const size = props.size ?? LH_CIRCLE_PROGRESS_DEFAULTS.size
  const showText = props.showText ?? LH_CIRCLE_PROGRESS_DEFAULTS.showText
  const aria = getCircleProgressAria({
    percentage: percent,
    label: props.label || undefined,
  })

  return {
    classes: getCircleProgressClassNames({ showText }),
    text: formatCircleText(percent),
    showText,
    canvasSize: size,
    ariaRole: String(aria.role ?? 'progressbar'),
    ariaValueNow: aria['aria-valuenow'] as number,
    ariaValueMin: aria['aria-valuemin'] as number,
    ariaValueMax: aria['aria-valuemax'] as number,
    ariaLabel: (aria['aria-label'] as string) ?? '',
  }
}
