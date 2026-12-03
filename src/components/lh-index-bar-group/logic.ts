/**
 * lh-index-bar-group 组件逻辑胶水（锚点 id 派生）
 *
 * 锚点 id 供父级 scroll-into-view 定位；data-index 供父级 selectorQuery
 * 度量回读索引键。激活高亮在父级侧栏索引项，不在锚点头。
 */
export type { LhIndexBarGroupProps } from './types'

/** 锚点 id 前缀（与父级 logic.anchorIdOf 同口径） */
const ANCHOR_ID_PREFIX = 'lh-index-anchor-'

/** 锚点 id（scroll-into-view 入参，不带 #） */
export function buildAnchorId(index: string): string {
  return `${ANCHOR_ID_PREFIX}${index}`
}
