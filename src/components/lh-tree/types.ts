/**
 * lh-tree 属性与事件的对外类型（消费 share core tree 契约）
 */
export type { LhTreeItemView, LhTreeProps, LhTreeState } from './logic'
export {
  buildTreeItems,
  buildTreeView,
  findTreeItemNode,
  getEmptyText,
  getTreeClasses,
  getTreeScrollStyle,
  LH_TREE_DEFAULTS,
  LH_TREE_INDENT_BASE,
  LH_TREE_INDENT_STEP,
  resolveChecked,
  resolveExpanded,
  resolveSelected,
  toggleTreeCheck,
  toggleTreeExpand,
  toggleTreeSelect,
} from './logic'
export type { LhTreeCheckState, LhTreeNode } from '@lh-ui/share/lib/core/tree/types'
