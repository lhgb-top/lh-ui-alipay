/**
 * lh-tree 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Tree props 对齐：data / showCheckbox / multiple /
 * expandOnClickNode / defaultExpandedKeys / expandedKeys / defaultSelectedKeys /
 * selectedKeys / defaultCheckedKeys / checkedKeys / checkStrictly / disabled /
 * maxHeight；事件 expand / select / check。share 的 flattenTree /
 * getNodeCheckState / toggleCheckKeys / getTreeClassNames /
 * getTreeNodeClassNames 是真源。
 *
 * 【平台差异登记】
 * - 展开 / 选中 / 勾选级联全部消费 share core 纯函数，零拷贝。
 * - flattenTree 的扁平输出天然 setData 友好：本层把节点拍平成只含
 *   key / label / level / 状态 / 类名的渲染行（不携带整个 node 子树，
 *   事件回参用时再 findTreeNode 取回）。
 * - 勾选框是纯 CSS 元素（lh-tree-node__checkbox 的 ::after 伪元素绘勾，
 *   半选横杠同理），无需子组件 / 自造内部元素。
 * - 展开箭头用文本字符 ▸ + share 的 --expanded 旋转类（iconfont 无树专用箭头）。
 * - uniapp 的懒加载（load 回调）在端上无法经 properties 传函数，不实现
 *   （properties 不支持 Function 类型，需使用方自行把 children 塞进 data）；
 *   uniapp 的虚拟滚动 / 键盘导航（roving tabindex）端上同样不实现
 *   （无 ResizeObserver / 无键盘事件），长列表由 maxHeight + scroll-view 兜底。
 * - 受控 / 非受控双模：expandedKeys / selectedKeys / checkedKeys 传数组时
 *   受控，否则走组件内部态（default* 为初始值，与 uniapp 同款语义）。
 * - 空态文案走 share locales 单例（红线 1：文案不持有副本）。
 */
import {
  findTreeNode,
  flattenTree,
  getNodeCheckState,
  getTreeAria,
  getTreeClassNames,
  getTreeNodeAria,
  getTreeNodeClassNames,
  toggleCheckKeys,
} from '@lh-ui/share/lib/core/tree/logic'
import type {
  LhFlatTreeNode,
  LhTreeCheckState,
  LhTreeNode,
} from '@lh-ui/share/lib/core/tree/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { styleToString } from '../../utils/props'

/** 树组件的属性 */
export interface LhTreeProps {
  /** 树数据 */
  data: LhTreeNode[]
  /** 是否显示勾选框 */
  showCheckbox: boolean
  /** 是否多选（false 时点选互斥） */
  multiple: boolean
  /** 点按节点本体是否触发展开 */
  expandOnClickNode: boolean
  /** 初始展开键（非受控初始值） */
  defaultExpandedKeys: string[]
  /** 展开键（传数组时受控） */
  expandedKeys: string[] | undefined
  /** 初始选中键 */
  defaultSelectedKeys: string[]
  /** 选中键（传数组时受控） */
  selectedKeys: string[] | undefined
  /** 初始勾选键 */
  defaultCheckedKeys: string[]
  /** 勾选键（传数组时受控） */
  checkedKeys: string[] | undefined
  /** 父子不联动 */
  checkStrictly: boolean
  /** 整树禁用 */
  disabled: boolean
  /** 容器最大高度（设置时渲染 scroll-view 纵向滚动） */
  maxHeight: string | number | undefined
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_TREE_DEFAULTS: LhTreeProps = {
  data: [] as LhTreeNode[],
  showCheckbox: false,
  multiple: false,
  expandOnClickNode: true,
  defaultExpandedKeys: [],
  expandedKeys: undefined,
  defaultSelectedKeys: [],
  selectedKeys: undefined,
  defaultCheckedKeys: [],
  checkedKeys: undefined,
  checkStrictly: false,
  disabled: false,
  maxHeight: undefined,
}

/** 组件内部态（非受控时的展开 / 选中 / 勾选键） */
export interface LhTreeState {
  expanded: string[]
  selected: string[]
  checked: string[]
}

/** 扁平渲染行（直接喂 setData；不含 node 子树，事件回参按 key 取回） */
export interface LhTreeItemView {
  key: string
  label: string
  level: number
  isLeaf: boolean
  expanded: boolean
  selected: boolean
  disabled: boolean
  checkState: LhTreeCheckState
  classes: string
  checkboxClasses: string
  indentStyle: string
  /** 节点 aria（share getTreeNodeAria 真源展平） */
  ariaRole: string
  ariaLevel: number
  ariaExpanded: boolean
  ariaSelected: boolean
  ariaChecked: boolean | 'indeterminate'
  ariaDisabled: boolean
}

/** 每层缩进 px（与 uniapp 模板的 level * 18 + 8 同款） */
export const LH_TREE_INDENT_STEP = 18
/** 缩进基线 px */
export const LH_TREE_INDENT_BASE = 8

/** 有效展开键（受控优先，否则内部态） */
export function resolveExpanded(props: LhTreeProps, state: LhTreeState): string[] {
  return Array.isArray(props.expandedKeys) ? props.expandedKeys : state.expanded
}

/** 有效选中键 */
export function resolveSelected(props: LhTreeProps, state: LhTreeState): string[] {
  return Array.isArray(props.selectedKeys) ? props.selectedKeys : state.selected
}

/** 有效勾选键 */
export function resolveChecked(props: LhTreeProps, state: LhTreeState): string[] {
  return Array.isArray(props.checkedKeys) ? props.checkedKeys : state.checked
}

/** 空态文案（语言包真源） */
export function getEmptyText(_props: LhTreeProps): string {
  return lhlocale.t('tree.empty', '暂无数据')
}

/** 容器滚动样式（max-height 数字补 px，设置时启用 scroll-view） */
export function getTreeScrollStyle(props: LhTreeProps): string {
  if (props.maxHeight === undefined || props.maxHeight === null || props.maxHeight === '') return ''
  const value =
    typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : String(props.maxHeight)
  return styleToString({ 'max-height': value })
}

function buildCheckboxClasses(checkState: LhTreeCheckState): string {
  const classes = ['lh-tree-node__checkbox']
  if (checkState === 'checked') classes.push('lh-tree-node__checkbox--checked')
  if (checkState === 'indeterminate') classes.push('lh-tree-node__checkbox--indeterminate')
  return classes.join(' ')
}

/**
 * 预计算扁平渲染行（直接喂 setData）：
 * flattenTree（share 真源，只展开 expandedKeys 命中子树）→ 每行附加
 * 勾选态 / 选中态 / 类名 / 缩进，模板零计算渲染。
 */
export function buildTreeItems(props: LhTreeProps, state: LhTreeState): LhTreeItemView[] {
  const expanded = resolveExpanded(props, state)
  const selected = resolveSelected(props, state)
  const checked = resolveChecked(props, state)
  const flat: LhFlatTreeNode[] = flattenTree(props.data, expanded)
  return flat.map((item) => {
    const isExpanded = expanded.includes(item.key)
    const isSelected = selected.includes(item.key)
    const isDisabled = !!item.node.disabled
    const checkState = props.showCheckbox
      ? getNodeCheckState(item.node, checked, props.checkStrictly)
      : 'unchecked'
    // 节点 aria（share getTreeNodeAria 真源，端侧展平）
    const checkedAria: boolean | 'indeterminate' | undefined = props.showCheckbox
      ? checkState === 'indeterminate'
        ? 'indeterminate'
        : checkState === 'checked'
      : undefined
    const nodeAria = getTreeNodeAria({
      level: item.level + 1,
      expanded: isExpanded,
      leaf: item.isLeaf,
      selected: isSelected,
      checked: checkedAria,
      disabled: isDisabled,
    })
    return {
      key: item.key,
      label: item.node.label,
      level: item.level,
      isLeaf: item.isLeaf,
      expanded: isExpanded,
      selected: isSelected,
      disabled: isDisabled,
      checkState,
      ariaRole: String(nodeAria.role ?? ''),
      ariaLevel: Number(nodeAria['aria-level'] ?? item.level + 1),
      ariaExpanded: nodeAria['aria-expanded'] === true,
      ariaSelected: nodeAria['aria-selected'] === true,
      ariaChecked: (nodeAria['aria-checked'] ?? false) as boolean | 'indeterminate',
      ariaDisabled: nodeAria['aria-disabled'] === true,
      classes: getTreeNodeClassNames({
        expanded: isExpanded,
        selected: isSelected,
        disabled: isDisabled,
        leaf: item.isLeaf,
      }).join(' '),
      checkboxClasses: buildCheckboxClasses(checkState),
      indentStyle: styleToString({
        'padding-left': `${item.level * LH_TREE_INDENT_STEP + LH_TREE_INDENT_BASE}px`,
      }),
    }
  })
}

/** 容器 aria（share getTreeAria 真源）：role=tree */
export function getTreeAriaRole(): string {
  return String(getTreeAria().role ?? '')
}

/** 容器类名（share getTreeClassNames 真源） */
export function getTreeClasses(props: LhTreeProps): string[] {
  return getTreeClassNames({ showCheckbox: props.showCheckbox })
}

/** 完整渲染视图（buildViewState 的 setData 载荷） */
export function buildTreeView(props: LhTreeProps, state: LhTreeState) {
  return {
    classes: getTreeClasses(props),
    items: buildTreeItems(props, state),
    emptyText: getEmptyText(props),
    scrollStyle: getTreeScrollStyle(props),
    scrollable: props.maxHeight !== undefined && props.maxHeight !== null && props.maxHeight !== '',
  }
}

/** 展开切换：返回新的展开键数组（无变化时返回原引用以便上层短路） */
export function toggleTreeExpand(
  props: LhTreeProps,
  state: LhTreeState,
  key: string,
): string[] {
  const expanded = resolveExpanded(props, state)
  if (expanded.includes(key)) return expanded.filter((k) => k !== key)
  return [...expanded, key]
}

/** 选中切换：multiple 时追加 / 移除，单选时互斥为 [key]（与 uniapp 同款） */
export function toggleTreeSelect(
  props: LhTreeProps,
  state: LhTreeState,
  key: string,
): string[] | undefined {
  const node = findTreeNode(props.data, key)
  if (!node || node.disabled || props.disabled) return undefined
  const selected = resolveSelected(props, state)
  if (props.multiple) {
    return selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]
  }
  return [key]
}

/** 勾选切换：share toggleCheckKeys 真源（级联后代 + 祖先回溯；checkStrictly 二态） */
export function toggleTreeCheck(
  props: LhTreeProps,
  state: LhTreeState,
  key: string,
): string[] | undefined {
  if (props.disabled) return undefined
  const node = findTreeNode(props.data, key)
  if (!node || node.disabled) return undefined
  return toggleCheckKeys(props.data, resolveChecked(props, state), key, {
    checkStrictly: props.checkStrictly,
  })
}

/** 按 key 取节点（事件回参用） */
export function findTreeItemNode(props: LhTreeProps, key: string): LhTreeNode | null {
  return findTreeNode(props.data, key)
}
