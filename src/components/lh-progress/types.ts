/**
 * lh-progress 属性与事件的对外类型（消费 share core progress 契约）
 */
export type { LhProgressCircleDash, LhProgressProps } from './logic'
export {
  getCircleDashArray,
  getClampedPercent,
  getProgressCanvasColors,
  getProgressBarStyle,
  getProgressClasses,
  getProgressText,
  getResolvedStatus,
  LH_PROGRESS_CANVAS_FALLBACK_COLORS,
  LH_PROGRESS_DEFAULTS,
} from './logic'
export type { LhProgressStatus, LhProgressType } from '@lh-ui/share/lib/core/progress/types'
