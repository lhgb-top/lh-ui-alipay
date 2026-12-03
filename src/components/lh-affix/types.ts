/**
 * lh-affix 属性与事件的对外类型（消费 share core affix 契约）
 */
export type { LhAffixMeasurement, LhAffixProps } from './logic'
export {
  LH_AFFIX_DEFAULTS,
  deriveAffixRect,
  getAffixClasses,
  getAffixContentStyle,
  getAffixPlaceholderStyle,
  isAffixStickyMode,
  shouldAffixBeFixed,
} from './logic'
export type { LhAffixState } from '@lh-ui/share/lib/core/affix/types'
