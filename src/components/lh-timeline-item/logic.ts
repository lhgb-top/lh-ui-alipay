/**
 * lh-timeline-item 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / wxapp 的 TimelineItem props 对齐：timestamp / type /
 * hollow；支付宝端独立使用追加位置参数 side / isLast / mode（wxapp 由
 * 容器 relations 下发，本端为声明式 props，见 ts 层头注释）。
 * share 的 getTimelineItemClassNames 是真源。
 */
import { getTimelineItemClassNames } from '@lh-ui/share/lib/core/timeline/logic'
import type {
  LhTimelineMode,
  LhTimelineType,
} from '@lh-ui/share/lib/core/timeline/types'

/** timeline-item 组件的属性 */
export interface LhTimelineItemProps {
  /** 时间戳（节点上方/侧边的时间文案） */
  timestamp: string
  /** 节点语义类型（primary / success / warning / danger；'' 即默认主色节点） */
  type: LhTimelineType | undefined
  /** 空心节点 */
  hollow: boolean
  /** 节点侧别（alternate 模式下左右交替，容器/使用方计算） */
  side: 'left' | 'right'
  /** 容器模式（left / alternate；登记契约，类名经 side 表达） */
  mode: LhTimelineMode
  /** 是否末项（连接线由 --last 类隐藏） */
  isLast: boolean
}

/** 默认值与 wxapp 的 LH_TIMELINE_ITEM_DEFAULTS + LH_TIMELINE_ITEM_POSITION_DEFAULTS 合并对齐 */
export const LH_TIMELINE_ITEM_DEFAULTS: LhTimelineItemProps = {
  timestamp: '',
  type: undefined,
  hollow: false,
  side: 'left',
  mode: 'left',
  isLast: false,
}

/** 节点 class 列表（share 真源 + 声明式位置参数） */
export function getTimelineItemClasses(props: LhTimelineItemProps): string[] {
  return getTimelineItemClassNames({
    type: props.type || undefined,
    hollow: props.hollow,
    side: props.side,
    isLast: props.isLast,
  })
}
