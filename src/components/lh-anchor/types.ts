/**
 * lh-anchor 属性与事件的对外类型（消费 share core anchor 契约）
 */
export type { LhAnchorLinkView, LhAnchorProps } from './logic'
export {
  LH_ANCHOR_DEFAULTS,
  buildAnchorLinks,
  computeAnchorOffsets,
  getAnchorClasses,
  getAnchorTargetScrollTop,
  resolveAnchorActive,
} from './logic'
export type { LhAnchorItem, LhFlatAnchorItem } from '@lh-ui/share/lib/core/anchor/types'
