/**
 * lh-tree-select 属性与事件的对外类型（消费 share core tree 契约，胶水组合）
 */
export type { LhTreeSelectProps } from './logic'
export {
  LH_TREE_SELECT_DEFAULTS,
  buildMaskStyle,
  buildPopperStyle,
  getInitialPopperStyle,
  getSelectedKeys,
  getTreeSelectDisplayText,
  getTreeSelectPlaceholder,
} from './logic'
export type { LhTreeNode } from '@lh-ui/share/lib/core/tree/types'
