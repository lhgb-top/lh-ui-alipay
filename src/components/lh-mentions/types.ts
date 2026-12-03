/**
 * lh-mentions 属性与事件的对外类型（消费 share core mentions 契约）
 */
export type { LhMentionsProps } from './logic'
export {
  applyMention,
  buildMaskStyle,
  buildPopperStyle,
  extractMentions,
  filterMentionsOptions,
  getInitialPopperStyle,
  getMentionOptionClasses,
  getMentionsClasses,
  getTrailingMentionContext,
  LH_MENTIONS_DEFAULTS,
} from './logic'
export type { LhMentionOption } from '@lh-ui/share/lib/core/mentions/types'
