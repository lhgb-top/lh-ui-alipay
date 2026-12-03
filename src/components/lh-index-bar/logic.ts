/**
 * lh-index-bar 组件逻辑胶水（引 share core/index-bar 纯函数）
 *
 * scroll-view 锚点定位形态：scroll-spy 换算（resolveActiveIndex）与
 * 触摸换算（hitIndexBar）全部消费 share core；侧栏索引项的类名 / 样式
 * 由本层按激活索引预计算成视图数组（axml 无法调用函数）。
 */
import {
  getIndexBarAria,
  getIndexBarItemClassNames,
  isActiveIndex,
  normalizeIndexList,
} from '@lh-ui/share/lib/core/index-bar/logic'
import type { LhIndexBarProps } from './types'

export type { LhIndexBarProps } from './types'

/** 侧栏索引项视图（axml 数组绑定） */
export interface LhIndexBarItemView {
  /** 索引键 */
  key: string
  /** 类名数组 */
  classes: string[]
  /** 内联样式文本（自定义高亮色；空串表示取令牌） */
  styleText: string
}

/** index-bar 视图状态（axml 绑定；索引签名供 setData 直传） */
export interface LhIndexBarViewState {
  [key: string]: unknown
  classes: string[]
  ariaLabel: string
  sidebarVisible: boolean
  indexItems: LhIndexBarItemView[]
  scrollIntoView: string
  toastVisible: boolean
  toastIndex: string
}

/** 锚点 id（scroll-into-view 入参，不带 #） */
export function anchorIdOf(index: string): string {
  return `lh-index-anchor-${index}`
}

/**
 * 构建侧栏索引项视图：激活索引命中加修饰与高亮色。
 */
export function buildIndexItems(
  props: LhIndexBarProps,
  list: string[],
  active: string,
): LhIndexBarItemView[] {
  const highlight = props.highlightColor ?? ''
  return list.map((key) => {
    const hit = isActiveIndex(active, key)
    const styleText = highlight && hit ? `color: ${highlight};` : ''
    return { key, classes: getIndexBarItemClassNames(hit), styleText }
  })
}

/**
 * 构建根视图状态（未传 indexList 走 A-Z 默认表；空数组无侧栏）。
 */
export function createLhIndexBarViewState(
  props: LhIndexBarProps,
  active: string = '',
): LhIndexBarViewState {
  const list = normalizeIndexList(props.indexList ?? undefined)
  const sticky = props.sticky ?? true
  const classes = ['lh-index-bar', ...(sticky ? ['lh-index-bar--sticky'] : [])]
  return {
    classes,
    ariaLabel: getIndexBarAria(),
    sidebarVisible: list.length > 0,
    indexItems: buildIndexItems(props, list, active),
    scrollIntoView: active ? anchorIdOf(active) : '',
    toastVisible: false,
    toastIndex: '',
  }
}
