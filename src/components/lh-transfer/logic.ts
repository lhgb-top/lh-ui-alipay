/**
 * lh-transfer 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Transfer props 对齐：value（= modelValue，源区键
 * 集合）/ data / disabled；事件 input（值同步，与 v-model 语义一致）/ change
 * （值 + 方向）。share 的 partitionTransferData / filterTransferItems /
 * toggleTransferChecked / toggleTransferCheckAll / moveTransferKeys /
 * getTransferCheckAllState / getTransferClassNames / getTransferPanelClassNames
 * 是真源。
 *
 * 【平台差异登记】
 * - 受控 / 非受控双模：value 传数组时为受控（等价各端 modelValue），
 *   null / undefined 时走组件内部态（uniapp 同款语义）。
 * - 双列列表走 scroll-view 纵向滚动（小程序 view 无可靠溢出滚动）。
 * - 勾选框用支付宝原生 <checkbox> 承载（组件 json 固定无 usingComponents，
 *   无法嵌套 lh-checkbox 子组件）；半选态（some）原生 checkbox 无
 *   indeterminate 支持，仅 all 时勾选，部分选中由计数文案体现。
 * - uniapp 的键盘导航（roving tabindex / 方向键跨面板）在端上无键盘事件，
 *   不实现（与 dropdown / popover 同款登记）。
 * - 面板标题 / 搜索占位 / 空态文案默认值走 share locales 单例（红线 1：
 *   文案不持有副本），外层可用 left-title / right-title 覆盖。
 */
import {
  filterTransferItems,
  getTransferCheckAllState,
  getTransferClassNames,
  getTransferPanelClassNames,
  moveTransferKeys,
  partitionTransferData,
  toggleTransferChecked,
  toggleTransferCheckAll,
} from '@lh-ui/share/lib/core/transfer/logic'
import type { LhTransferItem, LhTransferSide } from '@lh-ui/share/lib/core/transfer/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'

/** 穿梭框组件的属性 */
export interface LhTransferProps {
  /** 源区（左侧）键集合：传数组时受控（等价各端 modelValue），null/undefined 走内部态 */
  value: Array<string | number> | undefined
  /** 全量数据（按 key 分配到左右两侧） */
  data: LhTransferItem[]
  /** 左面板标题（未传取语言包 transfer.sourceTitle） */
  leftTitle: string
  /** 右面板标题（未传取语言包 transfer.targetTitle） */
  rightTitle: string
  /** 是否禁用 */
  disabled: boolean
}

/** 默认值与 plus / uniapp 对齐（文案默认值走语言包，见 resolve*） */
export const LH_TRANSFER_DEFAULTS: LhTransferProps = {
  value: undefined,
  data: [] as LhTransferItem[],
  leftTitle: '',
  rightTitle: '',
  disabled: false,
}

/** 组件内部态（非受控源区键 + 勾选 + 两侧搜索词，均为 setData 友好的纯数据） */
export interface LhTransferState {
  sourceKeys: Array<string | number>
  checkedKeys: Array<string | number>
  leftQuery: string
  rightQuery: string
}

/** 列表项渲染视图（直接喂 setData） */
export interface LhTransferViewItem {
  key: string | number
  label: string
  disabled: boolean
  checked: boolean
  classes: string
  /** 项 aria（端侧轻量纯函数：role=option + aria-selected/aria-disabled） */
  ariaRole: string
  ariaSelected: boolean
  ariaDisabled: boolean
}

/** 侧面板的预计算渲染视图 */
export interface LhTransferPanelView {
  list: LhTransferViewItem[]
  allState: 'all' | 'some' | 'none'
  allChecked: boolean
  checkedCount: number
  countText: string
  query: string
  /** 列表 aria（端侧轻量纯函数：role=listbox） */
  ariaRole: string
}

/** 完整渲染视图（buildViewState 的 setData 载荷） */
export interface LhTransferView {
  classes: string[]
  leftPanelClasses: string[]
  rightPanelClasses: string[]
  leftTitle: string
  rightTitle: string
  searchPlaceholder: string
  emptyText: string
  moveRightDisabled: boolean
  moveLeftDisabled: boolean
  left: LhTransferPanelView
  right: LhTransferPanelView
}

/** 有效的源区键（受控优先，否则内部态；与 uniapp 的 sourceKeys 计算同款） */
export function resolveSourceKeys(
  props: LhTransferProps,
  state: LhTransferState,
): Array<string | number> {
  return Array.isArray(props.value) ? props.value : state.sourceKeys
}

/** 左面板标题：props > 语言包兜底 */
export function resolveLeftTitle(props: LhTransferProps): string {
  return props.leftTitle || lhlocale.t('transfer.sourceTitle', '列表一')
}

/** 右面板标题：props > 语言包兜底 */
export function resolveRightTitle(props: LhTransferProps): string {
  return props.rightTitle || lhlocale.t('transfer.targetTitle', '列表二')
}

/** 搜索占位文案（语言包真源） */
export function getSearchPlaceholder(_props: LhTransferProps): string {
  return lhlocale.t('transfer.searchPlaceholder', '请输入搜索内容')
}

/** 空态文案（语言包真源） */
export function getEmptyText(_props: LhTransferProps): string {
  return lhlocale.t('transfer.empty', '暂无数据')
}

/** 单侧列表项渲染视图（过滤 + 勾选 + 类名 + aria 预计算） */
function buildPanelList(
  items: LhTransferItem[],
  filtered: LhTransferItem[],
  checkedKeys: Array<string | number>,
): LhTransferViewItem[] {
  return filtered.map((item) => {
    const disabled = !!item.disabled
    const checked = checkedKeys.includes(item.key)
    return {
      key: item.key,
      label: item.label ?? String(item.key),
      disabled,
      checked,
      classes: ['lh-transfer-panel__item', disabled && 'lh-transfer-panel__item--disabled']
        .filter(Boolean)
        .join(' '),
      // 端侧轻量纯函数（share core 无 transfer 专属 aria）：勾选态即选中
      ariaRole: 'option',
      ariaSelected: checked,
      ariaDisabled: disabled,
    }
  })
}

/**
 * 穿梭框的 aria 属性包（share core 无 transfer 专属 aria，端侧轻量纯函数）：
 * 侧面板列表 role=listbox，列表项 role=option + aria-selected / aria-disabled
 * （勾选态即选中语义，与原生 checkbox 的勾选口径一致）。
 */
export interface LhTransferAria {
  /** 列表 aria-role */
  listRole: string
}

export function getTransferAriaFields(): LhTransferAria {
  return { listRole: 'listbox' }
}

/**
 * 预计算完整渲染视图（直接喂 setData）：
 * 分区 → 过滤 → 全选态 / 计数 → 列表项类名 / aria，模板零计算渲染。
 */
export function buildTransferView(
  props: LhTransferProps,
  state: LhTransferState,
): LhTransferView {
  const sourceKeys = resolveSourceKeys(props, state)
  const partitioned = partitionTransferData(props.data, sourceKeys)
  const leftItems = partitioned.left
  const rightItems = partitioned.right

  const filteredLeft = filterTransferItems(leftItems, state.leftQuery)
  const filteredRight = filterTransferItems(rightItems, state.rightQuery)

  const leftAllState = getTransferCheckAllState(state.checkedKeys, leftItems)
  const rightAllState = getTransferCheckAllState(state.checkedKeys, rightItems)

  const leftCheckedCount = leftItems.filter(
    (item) => !item.disabled && state.checkedKeys.includes(item.key),
  ).length
  const rightCheckedCount = rightItems.filter(
    (item) => !item.disabled && state.checkedKeys.includes(item.key),
  ).length

  const listRole = getTransferAriaFields().listRole
  const buildPanel = (
    side: LhTransferSide,
    items: LhTransferItem[],
    filtered: LhTransferItem[],
    allState: 'all' | 'some' | 'none',
    checkedCount: number,
    query: string,
  ): LhTransferPanelView => ({
    list: buildPanelList(items, filtered, state.checkedKeys),
    allState,
    allChecked: allState === 'all',
    checkedCount,
    countText: `${items.length} / ${props.data.length}`,
    query,
    ariaRole: listRole,
  })

  return {
    classes: getTransferClassNames({ disabled: props.disabled }),
    leftPanelClasses: getTransferPanelClassNames('left'),
    rightPanelClasses: getTransferPanelClassNames('right'),
    leftTitle: resolveLeftTitle(props),
    rightTitle: resolveRightTitle(props),
    searchPlaceholder: getSearchPlaceholder(props),
    emptyText: getEmptyText(props),
    moveRightDisabled: props.disabled || leftCheckedCount === 0,
    moveLeftDisabled: props.disabled || rightCheckedCount === 0,
    left: buildPanel('left', leftItems, filteredLeft, leftAllState, leftCheckedCount, state.leftQuery),
    right: buildPanel(
      'right',
      rightItems,
      filteredRight,
      rightAllState,
      rightCheckedCount,
      state.rightQuery,
    ),
  }
}

/** 勾选切换（禁用项不响应），返回新的 checkedKeys */
export function toggleItemChecked(
  props: LhTransferProps,
  state: LhTransferState,
  key: string | number,
): Array<string | number> {
  if (props.disabled) return state.checkedKeys
  const item = props.data.find((d) => d.key === key)
  if (!item || item.disabled) return state.checkedKeys
  return toggleTransferChecked(state.checkedKeys, key)
}

/** 全选 / 全不选某侧（跳过禁用项），返回新的 checkedKeys */
export function toggleSideAll(
  props: LhTransferProps,
  state: LhTransferState,
  side: LhTransferSide,
): Array<string | number> {
  if (props.disabled) return state.checkedKeys
  const partitioned = partitionTransferData(props.data, resolveSourceKeys(props, state))
  const items = side === 'left' ? partitioned.left : partitioned.right
  return toggleTransferCheckAll(state.checkedKeys, items)
}

/**
 * 移动勾选项到对侧（share moveTransferKeys 真源）。
 * 返回新的内部态：源区键更新 + 勾选清空（与 uniapp 的 move 同款）。
 */
export function moveTransfer(
  props: LhTransferProps,
  state: LhTransferState,
  direction: 'left-to-right' | 'right-to-left',
): { sourceKeys: Array<string | number>; checkedKeys: Array<string | number> } {
  const sourceKeys = resolveSourceKeys(props, state)
  if (props.disabled) return { sourceKeys, checkedKeys: state.checkedKeys }
  const nextSourceKeys = moveTransferKeys(sourceKeys, props.data, state.checkedKeys, direction)
  return { sourceKeys: nextSourceKeys, checkedKeys: [] }
}
