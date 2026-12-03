/**
 * lh-cascader 属性与事件的对外类型（消费 share core cascader 契约）
 */
export type {
  LhCascaderPanelItemView,
  LhCascaderPanelView,
  LhCascaderProps,
  LhCascaderSearchItemView,
  LhCascaderSelection,
  LhCascaderState,
} from './logic'
export {
  buildCascaderPanels,
  buildCascaderTags,
  buildSearchResults,
  clearCascaderSelection,
  getCascaderClasses,
  getCascaderPanelStyle,
  getDisplayValue,
  getFilterPlaceholder,
  getNoMatchText,
  getPathLabel,
  getPlaceholderStyle,
  handlePanelItemClick,
  isFiltering,
  LH_CASCADER_DEFAULTS,
  resolveOptions,
  resolvePathNodes,
  resolvePlaceholder,
  resolveSize,
  selectCascaderNode,
  showClearButton,
  syncMultiSelected,
} from './logic'
export type {
  LhCascaderItemConfig,
  LhCascaderNode,
  LhCascaderPanelItem,
  LhCascaderPath,
  LhCascaderSearchResult,
} from '@lh-ui/share/lib/core/cascader/types'
