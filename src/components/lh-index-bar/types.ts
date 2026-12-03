/**
 * lh-index-bar 组件类型（消费 share core/index-bar 的换算语义）
 *
 * 平台差异（登记）：本端滚动载体是组件自渲染的 scroll-view
 * （scroll-into-view 锚点定位 + onScroll 驱动 scroll-spy）；
 * 锚点度量走 createSelectorQuery（组件作用域）。
 */

/** 索引栏 Props（与 plus / uniapp 同构；alipay props 可选即未传） */
export interface LhIndexBarProps {
  /** 索引项数组（未传默认 A-Z 26 项；空数组渲染无侧栏） */
  indexList?: string[]
  /** 锚点分组头吸顶（本端 scroll-view 无 sticky 语义，登记为 CSS 口径） */
  sticky?: boolean
  /** 吸顶偏移 px（导航栏占位用） */
  stickyOffsetTop?: number
  /** 激活索引高亮色（未传取 indexBar.highlightColor 令牌） */
  highlightColor?: string
}

export const LH_INDEX_BAR_DEFAULTS: Required<
  Pick<LhIndexBarProps, 'sticky' | 'stickyOffsetTop' | 'highlightColor'>
> = {
  sticky: true,
  stickyOffsetTop: 0,
  highlightColor: '',
}

/** IndexBarGroup Props（锚点分组，与侧栏 indexList 项对齐） */
export interface LhIndexBarGroupProps {
  /** 分组索引键（如 A，必填） */
  index: string
}

/** IndexBarItem Props（分组内普通条目） */
export interface LhIndexBarItemProps {
  /** 禁用（降低对比度） */
  disabled?: boolean
}
