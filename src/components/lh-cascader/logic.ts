/**
 * lh-cascader 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Cascader props 对齐：value（= modelValue）/
 * options / size / disabled / clearable / placeholder / readonly /
 * showAllLevels / checkStrictly / emitPath / multiple / cascading / separator /
 * collapseTags / filterable / itemConfig；事件 input（值同步，与 v-model 语义
 * 一致）/ change（值 + 节点路径）。share 的 normalizeCascaderNodes / findNode /
 * findPathByValues / expandLastValue / getPanelItems / searchNodes /
 * getCascaderClassNames 是真源。
 *
 * 【平台差异登记】
 * - 弹层定位为纯 CSS 预设（面板相对触发器 absolute 定位），无 DOM 测量
 *   （与 dropdown / popover 同款登记，精确 rect 定位留待 SelectorQuery 增强）。
 * - cascading 悬停展开在端上无 hover 语义，子级展开统一走点击
 *   （prop 保留契约对齐，端上忽略）。
 * - 多列与搜索结果走 scroll-view 纵向滚动（view 无可靠溢出滚动）。
 * - 占位文字色：share 的 ::placeholder 规则净化期被剔除（ACSS 不支持），
 *   占位文本走内联色（见 getPlaceholderStyle）。
 * - 键盘导航（↑↓←→ / Enter / Escape，roving tabindex）端上无键盘事件，不实现。
 * - 文案占位 / 无匹配 / 搜索框占位走 share locales 单例（红线 1：文案不持有副本）。
 * - share getSelectedLabelPath 的 ' / ' 拼接在端上被 separator 参数化
 *   （getPathLabel），标签 / 回显的拼接一律 JS 侧预计算（模板 join 不了）。
 * - itemConfig 字段别名经 normalizeCascaderNodes 一次性归一化，后续逻辑统一
 *   消费标准结构（与 plus 同款）。
 */
import {
  expandLastValue,
  findNode,
  findPathByValues,
  getCascaderClassNames,
  getCascaderColumnAria,
  getCascaderItemAria,
  getCascaderTriggerAria,
  getPanelItems,
  normalizeCascaderNodes,
  searchNodes,
} from '@lh-ui/share/lib/core/cascader/logic'
import type { LhCascaderNode, LhCascaderPanelItem } from '@lh-ui/share/lib/core/cascader/types'
import type { LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { getLhConfig } from '../../config-provider/config'
import { styleToString } from '../../utils/props'

/** 级联面板节点 id（AXML 静态 id，兼作触发器 aria-controls 关联键） */
const CASCADER_PANEL_ID = 'lh-cascader-panel'

/**
 * 触发器的 aria 属性（share getCascaderTriggerAria 真源，端侧展平）：
 * aria-expanded + aria-haspopup=listbox + aria-controls 指向级联面板；
 * 禁用 / 只读时附 aria-disabled。
 */
export interface LhCascaderTriggerAria {
  expanded: boolean
  haspopup: string
  controls: string
  disabled: boolean
}

export function getCascaderTriggerAriaFields(
  props: LhCascaderProps,
  visible: boolean,
): LhCascaderTriggerAria {
  const attrs = getCascaderTriggerAria(visible, CASCADER_PANEL_ID)
  return {
    expanded: attrs['aria-expanded'] === true,
    haspopup: String(attrs['aria-haspopup'] ?? ''),
    controls: String(attrs['aria-controls'] ?? ''),
    disabled: props.disabled || props.readonly,
  }
}

/**
 * 面板列的 aria（share getCascaderColumnAria 真源，端侧展平）：
 * 每列 role=listbox + aria-level 标注层级（从 1 开始）。
 */
export interface LhCascaderColumnAria {
  role: string
  level: number
}

export function getCascaderColumnAriaFields(panelIndex: number): LhCascaderColumnAria {
  const attrs = getCascaderColumnAria(undefined, panelIndex + 1)
  return {
    role: String(attrs.role ?? ''),
    level: Number(attrs['aria-level'] ?? panelIndex + 1),
  }
}

/**
 * 面板项的 aria 属性（share getCascaderItemAria 真源，端侧展平）：
 * role=option + 有子级时 aria-expanded + aria-selected + aria-disabled。
 */
export interface LhCascaderItemAria {
  role: string
  expanded: boolean
  selected: boolean
  disabled: boolean
}

export function getCascaderItemAriaFields(state: {
  selected: boolean
  expanded?: boolean
  disabled?: boolean
  hasChildren?: boolean
}): LhCascaderItemAria {
  const attrs = getCascaderItemAria(state)
  return {
    role: String(attrs.role ?? ''),
    expanded: attrs['aria-expanded'] === true,
    selected: attrs['aria-selected'] === true,
    disabled: attrs['aria-disabled'] === true,
  }
}

/** 级联选择器组件的属性 */
export interface LhCascaderProps {
  /** 选中值（单选为路径数组，多选为末级值数组；= 各端 modelValue） */
  value: Array<string | number>
  /** 选项数据（支持 itemConfig 字段别名） */
  options: LhCascaderNode[]
  /** 尺寸（未传取全局配置，再兜底 medium） */
  size: string | undefined
  /** 是否禁用 */
  disabled: boolean
  /** 是否可清空 */
  clearable: boolean
  /** 占位文案（未传取语言包 cascader.placeholder） */
  placeholder: string
  /** 只读 */
  readonly: boolean
  /** 回显是否展示所有层级 */
  showAllLevels: boolean
  /** 父子不联动（可选任意一级） */
  checkStrictly: boolean
  /** change/input 是否输出完整路径 */
  emitPath: boolean
  /** 多选 */
  multiple: boolean
  /** 悬停展开（端上无 hover 语义，忽略） */
  cascading: boolean
  /** 分隔符（回显 / 标签拼接） */
  separator: string
  /** 折叠标签 */
  collapseTags: boolean
  /** 可搜索 */
  filterable: boolean
  /** 字段别名映射 */
  itemConfig: Record<string, string>
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_CASCADER_DEFAULTS: LhCascaderProps = {
  value: [] as Array<string | number>,
  options: [] as LhCascaderNode[],
  size: undefined,
  disabled: false,
  clearable: true,
  placeholder: '',
  readonly: false,
  showAllLevels: true,
  checkStrictly: false,
  emitPath: true,
  multiple: false,
  cascading: true,
  separator: '/',
  collapseTags: false,
  filterable: false,
  itemConfig: {},
}

/** 组件内部态（展开链 / 多选内部态 / 过滤词） */
export interface LhCascaderState {
  /** expandedValues[i + 1] 是第 i 列被展开节点的完整值路径 */
  expandedValues: Array<Array<string | number>>
  /** 多选内部态：每条选中项的完整值路径 */
  multiSelected: Array<Array<string | number>>
  filterText: string
}

/** 面板项渲染视图（直接喂 setData） */
export interface LhCascaderPanelItemView {
  key: string
  value: string | number
  label: string
  disabled: boolean
  expanded: boolean
  hasChildren: boolean
  active: boolean
  classes: string
  /** 项 aria（share getCascaderItemAria 真源展平） */
  ariaRole: string
  ariaExpanded: boolean
  ariaSelected: boolean
  ariaDisabled: boolean
}

/** 搜索结果渲染视图 */
export interface LhCascaderSearchItemView {
  key: string
  /** 原始值路径（dataset 按 key 回参后按此还原，避免字符串/数字类型漂移） */
  path: Array<string | number>
  label: string
  active: boolean
  classes: string
  /** 项 aria（share getCascaderItemAria 真源展平，叶子无 aria-expanded） */
  ariaRole: string
  ariaSelected: boolean
  ariaDisabled: boolean
}

/** 面板列渲染视图 */
export interface LhCascaderPanelView {
  items: LhCascaderPanelItemView[]
  /** 列 aria（share getCascaderColumnAria 真源展平：role=listbox + level） */
  ariaRole: string
  ariaLevel: number
}

/** 选中结果载荷（change / input 事件回参） */
export interface LhCascaderSelection {
  value: Array<string | number>
  path: LhCascaderNode[] | null
  /** 多选时需落地的内部态 */
  multiSelected: Array<Array<string | number>>
  /** 单选时选后是否关闭面板 */
  close: boolean
}

/** 选项字段别名（itemConfig 属性 → share 契约类型） */
function toItemConfig(itemConfig: Record<string, string>) {
  return {
    value: itemConfig.value,
    label: itemConfig.label,
    children: itemConfig.children,
    disabled: itemConfig.disabled,
    leaf: itemConfig.leaf,
  }
}

/** 选项归一化（share normalizeCascaderNodes 真源） */
export function resolveOptions(props: LhCascaderProps): LhCascaderNode[] {
  return normalizeCascaderNodes(props.options ?? [], toItemConfig(props.itemConfig ?? {}))
}

/** 有效尺寸：props > 全局配置 > medium（getSize 同款优先级） */
export function resolveSize(props: LhCascaderProps): LhComponentSize {
  return (props.size || getLhConfig().size || 'medium') as LhComponentSize
}

/** 占位文案：props > 语言包兜底 */
export function resolvePlaceholder(props: LhCascaderProps): string {
  return props.placeholder || lhlocale.t('cascader.placeholder', '请选择')
}

/** 搜索框占位文案（语言包真源） */
export function getFilterPlaceholder(_props: LhCascaderProps): string {
  return lhlocale.t('cascader.filter', '搜索')
}

/** 无匹配文案（语言包真源） */
export function getNoMatchText(_props: LhCascaderProps): string {
  return lhlocale.t('cascader.noMatch', '无匹配数据')
}

/** 占位文字内联色（share ::placeholder 规则净化期被剔除，ACSS 不支持） */
export function getPlaceholderStyle(isPlaceholder: boolean): string {
  return isPlaceholder ? styleToString({ color: 'var(--lh-text-placeholder, #B0B0B0)' }) : ''
}

/** 是否处于搜索过滤态 */
export function isFiltering(props: LhCascaderProps, state: LhCascaderState): boolean {
  return props.filterable && state.filterText.trim().length > 0
}

/** 触发器 class 列表（share getCascaderClassNames 真源） */
export function getCascaderClasses(
  props: LhCascaderProps,
  visible: boolean,
): string[] {
  return getCascaderClassNames({
    size: resolveSize(props),
    disabled: props.disabled,
    visible,
    readonly: props.readonly,
  })
}

/** 面板内联样式（相对触发器 absolute 定位的 CSS 预设 + z-index） */
export function getCascaderPanelStyle(_props: LhCascaderProps): string {
  const zIndex = getLhConfig().zIndex
  const style: Record<string, string> = { position: 'absolute', top: '100%', left: '0' }
  if (zIndex != null) style['z-index'] = String(zIndex)
  return styleToString(style)
}

/**
 * 面板列预计算（与 plus / uniapp 的 panels 计算同构）：
 * expandedValues[i + 1] 的末位节点决定第 i + 1 列的数据源；数据耗尽则停止追加。
 * 直接喂 setData：每项含 value / 类名 / 展开态 / 激活态。
 */
export function buildCascaderPanels(
  props: LhCascaderProps,
  state: LhCascaderState,
): LhCascaderPanelView[] {
  const options = resolveOptions(props)
  const result: LhCascaderPanelView[] = []
  let currentNodes = options
  for (let i = 0; i < state.expandedValues.length && currentNodes.length; i++) {
    const items = getPanelItems(currentNodes, new Set(state.expandedValues[i + 1] ?? []))
    const columnAria = getCascaderColumnAriaFields(i)
    result.push({
      ariaRole: columnAria.role,
      ariaLevel: columnAria.level,
      items: items.map((item) => toPanelItemView(props, state, i, item)),
    })
    const nextPath = state.expandedValues[i + 1] ?? []
    if (nextPath.length) {
      const node = findNode(currentNodes, nextPath[nextPath.length - 1])
      currentNodes = node?.node.children ?? []
    } else {
      break
    }
  }
  return result
}

/** share LhCascaderPanelItem → 端侧渲染视图（类名 / 激活态 / aria 预计算） */
function toPanelItemView(
  props: LhCascaderProps,
  state: LhCascaderState,
  panelIndex: number,
  item: LhCascaderPanelItem,
): LhCascaderPanelItemView {
  const active = isPanelActive(state, panelIndex, item.value)
  const aria = getCascaderItemAriaFields({
    selected: active,
    expanded: item.isExpanded,
    disabled: item.isDisabled,
    hasChildren: item.hasChildren,
  })
  return {
    key: String(item.value),
    value: item.value,
    label: item.label,
    disabled: item.isDisabled,
    expanded: item.isExpanded,
    hasChildren: item.hasChildren,
    active,
    classes: [
      'lh-cascader-panel__item',
      active && 'lh-cascader-panel__item--active',
      item.isDisabled && 'lh-cascader-panel__item--disabled',
    ]
      .filter(Boolean)
      .join(' '),
    ariaRole: aria.role,
    ariaExpanded: aria.expanded,
    ariaSelected: aria.selected,
    ariaDisabled: aria.disabled,
  }
}

/** 第 panelIndex 列中处于展开链上的项（expandedValues[panelIndex + 1] 的末位） */
export function isPanelActive(
  state: LhCascaderState,
  panelIndex: number,
  value: string | number,
): boolean {
  const nextPath = state.expandedValues[panelIndex + 1] ?? []
  return nextPath.length > 0 && nextPath[nextPath.length - 1] === value
}

/** 搜索结果（share searchNodes 真源：大小写不敏感、默认上限 50 条） */
export function buildSearchResults(
  props: LhCascaderProps,
  state: LhCascaderState,
): LhCascaderSearchItemView[] {
  if (!isFiltering(props, state)) return []
  const options = resolveOptions(props)
  const selected = getSelectedPaths(props, state)
  return searchNodes(options, state.filterText.trim(), [], toItemConfig(props.itemConfig ?? {})).map(
    (result) => {
      const active = selected.some((path) => path.join(',') === result.path.join(','))
      const aria = getCascaderItemAriaFields({ selected: active })
      return {
        key: result.path.join('-'),
        path: result.path,
        label: result.pathLabels.join(props.separator),
        active,
        classes: [
          'lh-cascader-panel__search-item',
          active && 'lh-cascader-panel__search-item--active',
        ]
          .filter(Boolean)
          .join(' '),
        ariaRole: aria.role,
        ariaSelected: aria.selected,
        ariaDisabled: aria.disabled,
      }
    },
  )
}

/** 当前选中路径集合（多选取内部态，单选回显 value；emitPath=false 时还原完整路径） */
function getSelectedPaths(props: LhCascaderProps, state: LhCascaderState): Array<Array<string | number>> {
  if (props.multiple) return state.multiSelected
  if (!props.value?.length) return []
  const options = resolveOptions(props)
  const current = props.emitPath
    ? props.value
    : (expandLastValue(options, props.value[0]) ?? props.value)
  return [current]
}

/** 值路径 → 标签文案（separator 参数化的 getSelectedLabelPath 同款语义） */
export function getPathLabel(
  props: LhCascaderProps,
  values: Array<string | number>,
): string {
  const path = findPathByValues(resolveOptions(props), values, toItemConfig(props.itemConfig ?? {}))
  return path?.nodes.map((n) => n.label).join(props.separator) ?? ''
}

/** 按值解析节点路径；emitPath=false 时从叶值还原完整路径 */
export function resolvePathNodes(
  props: LhCascaderProps,
  values: Array<string | number>,
): LhCascaderNode[] | null {
  const options = resolveOptions(props)
  const direct = findPathByValues(options, values, toItemConfig(props.itemConfig ?? {}))
  if (direct) return direct.nodes
  if (values.length === 1) {
    const expanded = expandLastValue(options, values[0])
    if (expanded) {
      return findPathByValues(options, expanded, toItemConfig(props.itemConfig ?? {}))?.nodes ?? null
    }
  }
  return null
}

/** 触发器回显文案（单选；多选用标签展示，正文留空） */
export function getDisplayValue(
  props: LhCascaderProps,
  state: LhCascaderState,
): string {
  if (isFiltering(props, state)) return state.filterText
  if (props.multiple) return ''
  if (props.value?.length) {
    const nodes = resolvePathNodes(props, props.value)
    if (nodes) {
      return props.showAllLevels
        ? nodes.map((n) => n.label).join(props.separator)
        : nodes[nodes.length - 1].label
    }
  }
  return ''
}

/** 多选标签视图（collapseTags 折叠为首个 + +N 计数） */
export function buildCascaderTags(
  props: LhCascaderProps,
  state: LhCascaderState,
): { show: boolean; tags: string[]; showMore: boolean; moreCount: number } {
  if (!props.multiple) return { show: false, tags: [], showMore: false, moreCount: 0 }
  const tags = state.multiSelected.map((path) => getPathLabel(props, path) || String(path[path.length - 1]))
  if (props.collapseTags) {
    const visible = tags.slice(0, 1)
    return {
      show: visible.length > 0,
      tags: visible,
      showMore: state.multiSelected.length > visible.length,
      moreCount: state.multiSelected.length - visible.length,
    }
  }
  return { show: tags.length > 0, tags, showMore: false, moreCount: 0 }
}

/** 是否展示清空按钮 */
export function showClearButton(
  props: LhCascaderProps,
  state: LhCascaderState,
): boolean {
  if (!props.clearable || props.disabled || props.readonly) return false
  if (props.multiple) return state.multiSelected.length > 0
  return (props.value?.length ?? 0) > 0
}

/** 面板项点击：有子级且未展开时先展开（checkStrictly 下直接选中） */
export function handlePanelItemClick(
  props: LhCascaderProps,
  state: LhCascaderState,
  panelIndex: number,
  item: LhCascaderPanelItemView,
): { expandedValues: Array<Array<string | number>>; selection: LhCascaderSelection | null } {
  if (item.disabled) {
    return { expandedValues: state.expandedValues, selection: null }
  }
  const currentPath = state.expandedValues[panelIndex] ?? []
  const shouldExpand = item.hasChildren && !item.expanded && !props.checkStrictly
  if (shouldExpand) {
    // 替换该列的展开路径，收起更深的列
    return {
      expandedValues: [
        ...state.expandedValues.slice(0, panelIndex + 1),
        [...currentPath, item.value],
      ],
      selection: null,
    }
  }
  return {
    expandedValues: state.expandedValues,
    selection: selectCascaderNode(props, state, [...currentPath, item.value]),
  }
}

/** 选中节点（单选 / 多选分支，与 plus / uniapp 的 selectNode 同款） */
export function selectCascaderNode(
  props: LhCascaderProps,
  state: LhCascaderState,
  fullPath: Array<string | number>,
): LhCascaderSelection {
  if (props.multiple) {
    const exists = state.multiSelected.some((v) => v.join(',') === fullPath.join(','))
    const multiSelected = exists ? state.multiSelected : [...state.multiSelected, fullPath]
    return {
      value: multiSelected.map((v) => v[v.length - 1]),
      path: null,
      multiSelected,
      close: false,
    }
  }
  const value = props.emitPath ? fullPath : [fullPath[fullPath.length - 1]]
  const pathResult = findPathByValues(resolveOptions(props), fullPath, toItemConfig(props.itemConfig ?? {}))
  return {
    value,
    path: pathResult?.nodes ?? null,
    multiSelected: state.multiSelected,
    close: true,
  }
}

/** 清空选中（回到初始态） */
export function clearCascaderSelection(_state: LhCascaderState): {
  expandedValues: Array<Array<string | number>>
  multiSelected: Array<Array<string | number>>
} {
  return { expandedValues: [[]], multiSelected: [] }
}

/** value 变化时同步多选内部态（受控清空也要落到内部态，否则已选标签残留） */
export function syncMultiSelected(
  props: LhCascaderProps,
): Array<Array<string | number>> {
  if (!props.multiple) return []
  const options = resolveOptions(props)
  return (props.value ?? []).map((v) => expandLastValue(options, v) || [v])
}
