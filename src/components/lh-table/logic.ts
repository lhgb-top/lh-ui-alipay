/**
 * lh-table 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Table props 对齐：data / columns / height /
 * maxHeight / rowHeight / stripe / border / size / rowKey / defaultSortProp /
 * defaultSortOrder / defaultFilteredValues / filteredValues；事件 sortChange /
 * rowClick / filterChange。share 的 buildHeaderCells / flattenLeafColumns /
 * sortTableRows / filterTableRows / computeVisibleRange / getStickyOffsets /
 * getHeaderStickyOffsets / getGridTemplate / getTableCellClassNames /
 * getTableClassNames / getCellValue 是真源。
 *
 * 【平台差异登记】
 * - 横向滚动：外层 scroll-view（scroll-x）整表横向滚动；表体内嵌 scroll-view
 *   （scroll-y）承载纵向滚动与虚拟切片（与 uniapp MP 分支同构，单根横向滚动轴
 *   天然同步表头表体，无需双向同步机制）。
 * - 斑马纹：share 的 :nth-child(even) 规则净化期被改写为 --even 修饰类
 *   （ACSS 不支持 :nth-* 伪类），奇偶判定在端侧预计算补类——底色仍由
 *   share 的 .lh-table--stripe .lh-table__row--even 规则承载。
 * - 固定列：share 的 position: sticky 在 scroll-view 内支持度以支付宝开发者
 *   工具实测为准（uniapp MP 端登记为不可靠），sticky 偏移仍按 share 真源预计算
 *   落入 setData（契约不丢）。
 * - 自定义排序函数（sorter）/ 格式化函数（formatter）/ 自定义筛选判定
 *   （filterMethod）：小程序 properties 不支持传函数，端上仅消费 share 的
 *   默认实现（数值 / 字符串比较、String(value) 兜底、prop 全等筛选）。
 * - 自定义单元格插槽（column.slot）：支付宝 AXML 不支持按数据动态分发具名
 *   插槽，端上单元格固定渲染 getCellValue 的文本。
 * - 列宽拖拽（mousedown / 键盘语义）在端上不存在，不实现。
 * - 筛选面板定位用 createSelectorQuery 量触发器 rect 后 fixed 定位
 *   （lh-rate 的测量先例）；测量失败回退到表头行下方绝对定位。
 * - 空态 / 筛选文案走 share locales 单例（红线 1：文案不持有副本）。
 * - setData 不可含 Date 对象：日期列的值在 buildTableView 里先 plain 化为
 *   ISO 字符串再经 getCellValue（AGENTS 五「可渲染数据预计算」）。
 */
import {
  buildHeaderCells,
  computeVisibleRange,
  cycleSortOrder,
  filterTableRows,
  flattenLeafColumns,
  getCellValue,
  getGridTemplate,
  getHeaderStickyOffsets,
  getStickyOffsets,
  getTableCellClassNames,
  getTableClassNames,
  getTableSortAria,
  sortTableRows,
  LH_TABLE_ROW_HEIGHT,
} from '@lh-ui/share/lib/core/table/logic'
import type {
  LhTableColumn,
  LhTableHeaderCell,
  LhTableRow,
  LhTableSortOrder,
} from '@lh-ui/share/lib/core/table/types'
import { getLhConfig } from '../../config-provider/config'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { styleToString } from '../../utils/props'

/** 表格组件的属性 */
export interface LhTableProps {
  /** 行数据 */
  data: LhTableRow[]
  /** 列配置（children 配置即多级表头） */
  columns: LhTableColumn[]
  /** 固定高度（设置后启用虚拟滚动） */
  height: string | number | undefined
  /** 最大高度（超出滚动） */
  maxHeight: string | number | undefined
  /** 行高（虚拟滚动的开窗单位） */
  rowHeight: number
  /** 斑马纹 */
  stripe: boolean
  /** 边框 */
  border: boolean
  /** 尺寸（default / small / large） */
  size: string
  /** 行键字段 */
  rowKey: string
  /** 初始排序字段 */
  defaultSortProp: string | undefined
  /** 初始排序方向 */
  defaultSortOrder: LhTableSortOrder | undefined
  /** 初始筛选值（按 prop 索引） */
  defaultFilteredValues: Record<string, Array<string | number>>
  /** 受控筛选值（传对象时受控） */
  filteredValues: Record<string, Array<string | number>> | undefined
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_TABLE_DEFAULTS: LhTableProps = {
  data: [] as LhTableRow[],
  columns: [] as LhTableColumn[],
  height: undefined,
  maxHeight: undefined,
  rowHeight: LH_TABLE_ROW_HEIGHT,
  stripe: false,
  border: false,
  size: 'default',
  rowKey: 'id',
  defaultSortProp: undefined,
  defaultSortOrder: undefined,
  defaultFilteredValues: {},
  filteredValues: undefined,
}

/** 组件内部态（排序 / 筛选 / 虚拟滚动位置 / 筛选面板草稿） */
export interface LhTableState {
  sortProp: string | undefined
  sortOrder: LhTableSortOrder | undefined
  filtered: Record<string, Array<string | number>>
  scrollTop: number
  viewportHeight: number
  openFilterProp: string | null
  draftValues: Array<string | number>
}

/** 表头单元格视图 */
export interface LhTableHeaderCellView {
  key: string
  /** 列字段（筛选触发器 / 排序事件的 dataset 回参用） */
  prop: string
  /** 叶子列下标（组表头为 -1） */
  leafIndex: number
  /** 筛选触发器的渲染序号（无筛选触发器为 -1，供 createSelectorQuery 匹配 rect） */
  filterIndex: number
  label: string
  sortable: boolean
  sortIcon: string
  sortIconActive: boolean
  isLeaf: boolean
  hasFilter: boolean
  filterActive: boolean
  classes: string
  style: string
  /** 排序触发器 aria（share getTableSortAria 真源展平） */
  ariaSort: string
}

/** 表头视图（按层级分行） */
export interface LhTableHeaderView {
  rows: LhTableHeaderCellView[][]
  style: string
}

/** 表体单元格视图 */
export interface LhTableCellView {
  key: string
  text: string
  classes: string
  style: string
}

/** 表体行视图 */
export interface LhTableRowView {
  key: string | number
  rowIndex: number
  /** 行数据（已 plain 化：Date → ISO 串，setData 安全） */
  row: LhTableRow
  /** 行类名：lh-table__row + 斑马纹奇偶修饰（--even 由端侧预计算补类，
   *  share 的 :nth-child(even) 在净化期被改写为 --even 修饰类） */
  classes: string
  style: string
  cells: LhTableCellView[]
}

/** 筛选面板选项视图 */
export interface LhTableFilterOptionView {
  key: string
  /** 原始选项值（dataset 经 key 回参后按此还原，避免字符串/数字类型漂移） */
  value: string | number
  text: string
  checked: boolean
}

/** 筛选面板视图 */
export interface LhTableFilterPanelView {
  open: boolean
  title: string
  confirmText: string
  resetText: string
  multiple: boolean
  options: LhTableFilterOptionView[]
  style: string
}

/** 完整渲染视图（buildViewState 的 setData 载荷） */
export interface LhTableView {
  classes: string[]
  innerStyle: string
  header: LhTableHeaderView
  rows: LhTableRowView[]
  bodyStyle: string
  isEmpty: boolean
  emptyText: string
  isVirtual: boolean
  phantomStyle: string
  windowStyle: string
  filterPanel: LhTableFilterPanelView
}

/** z-index 优先级：props > 全局配置（getLhConfig().zIndex） */
function resolveZIndex(): number | undefined {
  return getLhConfig().zIndex
}

/** 有效筛选值（受控优先，否则内部态） */
export function resolveFiltered(
  props: LhTableProps,
  state: LhTableState,
): Record<string, Array<string | number>> {
  return props.filteredValues ?? state.filtered
}

/** 是否虚拟滚动模式（设置 height 即启用，与 uniapp 同款） */
export function isVirtualMode(props: LhTableProps): boolean {
  return props.height != null
}

/**
 * Date 值 plain 化：setData 不可含 Date 对象（AXML 模板也渲染不了），
 * 转成 ISO 日期串再交给 share 的 getCellValue。
 */
function plainifyRow(row: LhTableRow): LhTableRow {
  let changed = false
  const out: LhTableRow = {}
  for (const key of Object.keys(row)) {
    const value = row[key]
    if (value instanceof Date) {
      out[key] = value.toISOString().slice(0, 10)
      changed = true
    } else {
      out[key] = value
    }
  }
  return changed ? out : row
}

/** 尺寸归一化：纯数字（number 或 "200" 这类无单位数字串）补 px */
function normalizeSize(value: string | number | undefined): string | undefined {
  if (value == null) return undefined
  if (typeof value === 'number') return `${value}px`
  const trimmed = value.trim()
  return /^\d+(\.\d+)?$/.test(trimmed) ? `${trimmed}px` : value
}

/** 行键（缺省回退行下标） */
export function resolveRowKey(props: LhTableProps, row: LhTableRow, index: number): string | number {
  const key = row[props.rowKey]
  return key == null ? index : (key as string | number)
}

/** 表头单元格排序图标（与 uniapp 模板同款字符） */
function sortIconOf(sortProp: string | undefined, sortOrder: LhTableSortOrder | undefined, column: LhTableColumn): string {
  if (sortProp !== column.prop || !sortOrder) return '↕'
  return sortOrder === 'asc' ? '↑' : '↓'
}

/** 表头单元格对应的叶子列下标（组表头取其首个叶子；无叶子为 -1） */
function getLeafIndexOf(leafColumns: LhTableColumn[], cell: LhTableHeaderCell): number {
  for (let i = 0; i < leafColumns.length; i++) {
    if (i >= cell.leafStart && i < cell.leafStart + cell.leafSpan) return i
  }
  return -1
}

/**
 * 预计算表头视图（share buildHeaderCells + getHeaderStickyOffsets 真源）：
 * 多级表头按层级分行，单元格网格定位 / sticky 偏移 / 排序图标 / 筛选态
 * 全部预算，模板零计算渲染。
 */
export function buildTableHeader(props: LhTableProps, state: LhTableState): LhTableHeaderView {
  const cells: LhTableHeaderCell[] = buildHeaderCells(props.columns)
  const leafColumns = flattenLeafColumns(props.columns)
  const headerSticky = getHeaderStickyOffsets(leafColumns, cells)
  const filtered = resolveFiltered(props, state)
  const gridTemplate = getGridTemplate(leafColumns)

  // headerCells 已按层级先后入列，按 level 分行（与 uniapp headerRows 同款）
  const rows: LhTableHeaderCellView[][] = []
  // 筛选触发器按叶子列渲染序编号（组表头不_render 触发器），供测 rect 时按下标匹配
  let filterCursor = 0
  cells.forEach((cell, cellIndex) => {
    const hasFilter = cell.isLeaf && !!cell.column.filters?.length
    const view: LhTableHeaderCellView = {
      key: `${cell.level}-${cell.column.prop}`,
      prop: cell.column.prop,
      leafIndex: getLeafIndexOf(leafColumns, cell),
      filterIndex: hasFilter ? filterCursor++ : -1,
      label: cell.column.label,
      sortable: !!cell.column.sortable,
      sortIcon: sortIconOf(state.sortProp, state.sortOrder, cell.column),
      sortIconActive: !!(
        cell.column.sortable &&
        state.sortProp === cell.column.prop &&
        state.sortOrder
      ),
      isLeaf: cell.isLeaf,
      hasFilter,
      filterActive: (filtered[cell.column.prop] ?? []).length > 0,
      // 排序态 aria（share getTableSortAria 真源：当前列输出 ascending /
      // descending / none，不可排序列输出空串）
      ariaSort: String(
        getTableSortAria({
          sortOrder: state.sortProp === cell.column.prop ? state.sortOrder : undefined,
          sortable: !!cell.column.sortable,
        })['aria-sort'] ?? '',
      ),
      classes: getTableCellClassNames({
        align: cell.column.align ?? 'left',
        fixed: cell.column.fixed,
        lastFixedLeft: cell.isLeaf && leafColumns[cell.leafStart + 1]?.fixed !== 'left',
        firstFixedRight: cell.isLeaf && leafColumns[cell.leafStart - 1]?.fixed !== 'right',
      }).join(' '),
      style: '', // 下方赋值（先占位保持字段顺序可读）
    }
    const style: Record<string, string> = {
      'grid-column': `${cell.leafStart + 1} / span ${cell.colspan}`,
      'grid-row': `${cell.level + 1} / span ${cell.rowspan}`,
    }
    const sticky = headerSticky[cellIndex]
    if (sticky?.left != null) style.left = `${sticky.left}px`
    if (sticky?.right != null) style.right = `${sticky.right}px`
    if (cell.column.align) style['text-align'] = cell.column.align
    view.style = styleToString(style)
    ;(rows[cell.level] ??= []).push(view)
  })

  let headerStyle = styleToString({ 'grid-template-columns': gridTemplate })
  const depth = rows.length
  if (depth > 0) headerStyle += ' ' + styleToString({ 'grid-template-rows': `repeat(${depth}, auto)` })
  return { rows, style: headerStyle }
}

/**
 * 数据链：筛选（share filterTableRows）→ 排序（share sortTableRows），
 * 返回处理后的全量行（虚拟切片由 buildTableView 按区间截取）。
 */
export function buildSortedRows(props: LhTableProps, state: LhTableState): LhTableRow[] {
  const leafColumns = flattenLeafColumns(props.columns)
  const active = leafColumns
    .filter((column) => column.filters?.length)
    .map((column) => ({ column, values: resolveFiltered(props, state)[column.prop] ?? [] }))
  const filteredRows = filterTableRows(props.data, active)
  return sortTableRows(filteredRows, state.sortProp ?? '', state.sortOrder).map(plainifyRow)
}

/** MP 端横向滚动内层宽度：叶子列全部可换算为 px 时取总和，否则不设宽度 */
export function getTableInnerWidth(props: LhTableProps): string | undefined {
  const cols = flattenLeafColumns(props.columns)
  if (cols.length === 0) return undefined
  let total = 0
  for (const column of cols) {
    if (typeof column.width === 'number') {
      total += column.width
      continue
    }
    if (typeof column.width === 'string') {
      const px = /^(\d+(?:\.\d+)?)px$/.exec(column.width.trim())
      if (px) {
        total += parseFloat(px[1])
        continue
      }
    }
    return undefined
  }
  return `${total}px`
}

/** 筛选面板视图（打开时克隆当前选中态为草稿，确定才写回） */
export function buildFilterPanel(
  props: LhTableProps,
  state: LhTableState,
  panelRect: { left: number; top: number } | null,
): LhTableFilterPanelView {
  const leafColumns = flattenLeafColumns(props.columns)
  const column = state.openFilterProp
    ? leafColumns.find((c) => c.prop === state.openFilterProp) ?? null
    : null
  if (!column) {
    return {
      open: false,
      title: '',
      confirmText: '',
      resetText: '',
      multiple: true,
      options: [],
      style: '',
    }
  }
  const style: Record<string, string> = { position: 'fixed' }
  if (panelRect) {
    style.left = `${panelRect.left}px`
    style.top = `${panelRect.top}px`
  } else {
    // 测量失败回退：表头行下方绝对定位
    style.position = 'absolute'
    style.top = '0'
    style.left = '0'
  }
  const zIndex = resolveZIndex()
  if (zIndex != null) style['z-index'] = String(zIndex)
  return {
    open: true,
    title: lhlocale.t('table.filterTitle', '筛选'),
    confirmText: lhlocale.t('table.filterConfirm', '确定'),
    resetText: lhlocale.t('table.filterReset', '重置'),
    multiple: column.filterMultiple !== false,
    options: (column.filters ?? []).map((option) => ({
      key: String(option.value),
      value: option.value,
      text: option.text,
      checked: state.draftValues.includes(option.value),
    })),
    style: styleToString(style),
  }
}

/** 表体容器样式：height 优先于 maxHeight（与 uniapp bodyStyle 同款） */
export function getTableBodyStyle(props: LhTableProps): string {
  if (props.height != null) {
    return styleToString({ height: normalizeSize(props.height) ?? '' })
  }
  if (props.maxHeight != null) {
    return styleToString({ 'max-height': normalizeSize(props.maxHeight) ?? '' })
  }
  return ''
}

/**
 * 预计算完整渲染视图（直接喂 setData）：
 * 表头网格定位 / 排序后行 / 筛选 / 虚拟切片 / sticky 偏移 / 类名全部预算。
 */
export function buildTableView(
  props: LhTableProps,
  state: LhTableState,
  panelRect: { left: number; top: number } | null = null,
): LhTableView {
  const virtual = isVirtualMode(props)
  const sortedRows = buildSortedRows(props, state)
  const total = sortedRows.length
  const range = virtual
    ? computeVisibleRange(state.scrollTop, state.viewportHeight, props.rowHeight, total)
    : { start: 0, end: total, offsetY: 0, totalHeight: total * props.rowHeight }

  const leafColumns = flattenLeafColumns(props.columns)
  const stickyOffsets = getStickyOffsets(leafColumns)
  const gridTemplate = getGridTemplate(leafColumns)

  const rows: LhTableRowView[] = sortedRows
    .slice(range.start, range.end)
    .map((row, i) => {
      const index = range.start + i
      const rowStyle: Record<string, string> = { 'grid-template-columns': gridTemplate }
      if (virtual) rowStyle.height = `${props.rowHeight}px`
      return {
        key: resolveRowKey(props, row, index),
        rowIndex: index,
        row,
        // 斑马纹奇偶修饰（--even）：share 的 :nth-child(even) 在净化期被改写为
        // 修饰类，奇偶判定在端侧预计算补类（i % 2 === 1 对应 DOM 偶数位，
        // 底色由 .lh-table--stripe .lh-table__row--even 规则承载）
        classes: ['lh-table__row', i % 2 === 1 && 'lh-table__row--even']
          .filter(Boolean)
          .join(' '),
        style: styleToString(rowStyle),
        cells: leafColumns.map((column, colIndex) => {
          const cellStyle: Record<string, string> = {}
          const sticky = stickyOffsets[colIndex]
          if (sticky?.left != null) cellStyle.left = `${sticky.left}px`
          if (sticky?.right != null) cellStyle.right = `${sticky.right}px`
          if (column.align) cellStyle['text-align'] = column.align
          return {
            key: column.prop,
            text: getCellValue(row, column),
            classes: getTableCellClassNames({
              align: column.align ?? 'left',
              fixed: column.fixed,
              lastFixedLeft: leafColumns[colIndex + 1]?.fixed !== 'left',
              firstFixedRight: leafColumns[colIndex - 1]?.fixed !== 'right',
            }).join(' '),
            style: styleToString(cellStyle),
          }
        }),
      }
    })

  const innerWidth = getTableInnerWidth(props)
  return {
    classes: getTableClassNames({
      stripe: props.stripe,
      border: props.border,
      size: props.size,
      virtual,
    }),
    innerStyle: innerWidth ? styleToString({ width: innerWidth }) : '',
    header: buildTableHeader(props, state),
    rows,
    bodyStyle: getTableBodyStyle(props),
    isEmpty: total === 0,
    emptyText: lhlocale.t('table.empty', '暂无数据'),
    isVirtual: virtual,
    phantomStyle: virtual ? styleToString({ height: `${range.totalHeight}px` }) : '',
    windowStyle: virtual ? styleToString({ transform: `translateY(${range.offsetY}px)` }) : '',
    filterPanel: buildFilterPanel(props, state, panelRect),
  }
}

/** 排序切换：同列 asc → desc → 无循环（share cycleSortOrder 真源） */
export function toggleTableSort(
  props: LhTableProps,
  state: LhTableState,
  prop: string,
): { sortProp: string | undefined; sortOrder: LhTableSortOrder | undefined } {
  const leafColumns = flattenLeafColumns(props.columns)
  const column = leafColumns.find((c) => c.prop === prop)
  if (!column?.sortable) return { sortProp: state.sortProp, sortOrder: state.sortOrder }
  const nextOrder =
    state.sortProp === prop ? cycleSortOrder(state.sortOrder) : 'asc'
  return { sortProp: nextOrder ? prop : undefined, sortOrder: nextOrder }
}

/** 筛选草稿切换（多选） */
export function toggleDraftValue(
  state: LhTableState,
  value: string | number,
): Array<string | number> {
  return state.draftValues.includes(value)
    ? state.draftValues.filter((v) => v !== value)
    : [...state.draftValues, value]
}

/** 筛选草稿设值（单选） */
export function setDraftValue(_state: LhTableState, value: string | number): Array<string | number> {
  return [value]
}

/** 提交某列筛选（写回内部筛选表，返回新的 filtered 与待发事件载荷） */
export function commitTableFilter(
  props: LhTableProps,
  state: LhTableState,
  prop: string,
  values: Array<string | number>,
): {
  filtered: Record<string, Array<string | number>>
  payload: { prop: string; values: Array<string | number> }
} {
  const next = { ...resolveFiltered(props, state), [prop]: values }
  return { filtered: next, payload: { prop, values } }
}
