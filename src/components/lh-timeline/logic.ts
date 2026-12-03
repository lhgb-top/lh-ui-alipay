/**
 * lh-timeline 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Timeline props 对齐：mode（left / alternate）
 * 与节点语义类型 / 空心节点。share 的 getTimelineClassNames（容器类名）、
 * getTimelineItemClassNames（节点类名）、getTimelineSide（alternate 交替侧）
 * 是真源。
 *
 * 【平台差异登记】
 * - 节点数据走 items prop（数据驱动数组），替代 plus / uniapp 的
 *   timeline-item 插槽子组件（原生小程序无 provide/inject + token 注册，
 *   端上简化为数据驱动，同 lh-dropdown 先例）；自定义节点点（dot 插槽）
 *   端上不交付，统一为 share 样式的圆点。
 * - 连接线与节点圆点全部由 share 样式（伪元素 / 类名）绘制，模板不补
 *   装饰元素（B1 经验：勾选标记 / 滑块等装饰常由伪元素承担）。
 */
import {
  getTimelineClassNames,
  getTimelineItemClassNames,
  getTimelineSide,
} from '@lh-ui/share/lib/core/timeline/logic'
import type { LhTimelineMode, LhTimelineType } from '@lh-ui/share/lib/core/timeline/types'

/** 时间线节点（数据驱动形态） */
export interface LhTimelineItem {
  /** 时间戳文案 */
  timestamp?: string
  /** 内容文案 */
  content: string
  /** 语义类型（节点点着色） */
  type?: LhTimelineType
  /** 是否空心节点 */
  hollow?: boolean
}

/** 时间线组件的属性 */
export interface LhTimelineProps {
  /** 时间线节点数据（数据驱动形态，替代插槽子组件） */
  items: LhTimelineItem[]
  /** 布局模式：left 左侧 / alternate 左右交替 */
  mode: LhTimelineMode
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_TIMELINE_DEFAULTS: LhTimelineProps = {
  items: [] as LhTimelineItem[],
  mode: 'left',
}

/** 容器 class 列表（share getTimelineClassNames 真源：alternate 修饰） */
export function getTimelineClasses(props: LhTimelineProps): string[] {
  return getTimelineClassNames(props.mode)
}

/**
 * 时间线的 aria 属性包（share core 无 timeline 专属 aria，端侧轻量纯函数）：
 * 容器 role=list、节点项 role=listitem（列表语义，读屏软件可逐项播报）。
 */
export interface LhTimelineAria {
  /** 容器 aria-role */
  role: string
  /** 节点项 aria-role */
  itemRole: string
}

export function getTimelineAriaFields(): LhTimelineAria {
  return { role: 'list', itemRole: 'listitem' }
}

/**
 * 预计算时间线节点视图（直接喂 setData）：
 * 每项含 timestamp / content 与拼接好的 class 字符串（含语义类型、空心、
 * alternate 交替侧、末项标记）与 aria 展平字段，模板零计算渲染。
 */
export interface LhTimelineItemView {
  key: string
  timestamp: string
  content: string
  classes: string
  /** 节点项 aria（getTimelineAriaFields 真源展平） */
  ariaRole: string
}

export function buildTimelineItems(props: LhTimelineProps): LhTimelineItemView[] {
  const last = props.items.length - 1
  const itemRole = getTimelineAriaFields().itemRole
  return props.items.map((item, index) => {
    const side = props.mode === 'alternate' ? getTimelineSide(index) : 'left'
    const classes = getTimelineItemClassNames({
      type: item.type,
      hollow: item.hollow === true,
      side,
      isLast: index === last,
    })
    return {
      key: String(index),
      timestamp: item.timestamp ?? '',
      content: item.content,
      classes: classes.join(' '),
      ariaRole: itemRole,
    }
  })
}
