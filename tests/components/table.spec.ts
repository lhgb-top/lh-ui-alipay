/**
 * lh-table 逻辑层单测（share core table 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_TABLE_DEFAULTS,
  buildFilterPanel,
  buildSortedRows,
  buildTableHeader,
  buildTableView,
  commitTableFilter,
  getTableBodyStyle,
  getTableInnerWidth,
  isVirtualMode,
  resolveFiltered,
  toggleDraftValue,
  toggleTableSort,
} from '../../src/components/lh-table/logic'
import type { LhTableProps, LhTableState } from '../../src/components/lh-table/logic'
import type { LhTableColumn, LhTableRow } from '@lh-ui/share/lib/core/table/types'

const data: LhTableRow[] = [
  { id: 1, name: '张三', age: 30, city: '杭州' },
  { id: 2, name: '李四', age: 24, city: '北京' },
  { id: 3, name: '王五', age: 28, city: '杭州' },
]

const columns: LhTableColumn[] = [
  { prop: 'name', label: '姓名', width: 100, fixed: 'left' },
  { prop: 'age', label: '年龄', width: 80, sortable: true, align: 'right' },
  { prop: 'city', label: '城市', filters: [
    { text: '杭州', value: '杭州' },
    { text: '北京', value: '北京' },
  ] },
]

const initialState = (): LhTableState => ({
  sortProp: undefined,
  sortOrder: undefined,
  filtered: {},
  scrollTop: 0,
  viewportHeight: 0,
  openFilterProp: null,
  draftValues: [],
})

const base: LhTableProps = { ...LH_TABLE_DEFAULTS, data, columns }

describe('lh-table logic', () => {
  it('默认值与 LH_TABLE_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_TABLE_DEFAULTS.rowHeight).toBe(48)
    expect(LH_TABLE_DEFAULTS.stripe).toBe(false)
    expect(LH_TABLE_DEFAULTS.border).toBe(false)
    expect(LH_TABLE_DEFAULTS.size).toBe('default')
    expect(LH_TABLE_DEFAULTS.rowKey).toBe('id')
    expect(LH_TABLE_DEFAULTS.height).toBeUndefined()
    expect(LH_TABLE_DEFAULTS.maxHeight).toBeUndefined()
  })

  it('表头预计算：网格定位 / 排序图标 / 筛选态（share buildHeaderCells 真源）', () => {
    const header = buildTableHeader(base, initialState())
    expect(header.rows).toHaveLength(1)
    const cells = header.rows[0]
    expect(cells.map((c) => c.prop)).toEqual(['name', 'age', 'city'])
    expect(cells[0].style).toContain('grid-column: 1 / span 1;')
    expect(cells[1].sortable).toBe(true)
    expect(cells[1].sortIcon).toBe('↕')
    expect(cells[0].classes).toContain('lh-table__cell--fixed-left')
    expect(cells[2].hasFilter).toBe(true)
    expect(cells[2].filterIndex).toBe(0)
    expect(cells[1].filterIndex).toBe(-1)
    expect(header.style).toContain('grid-template-columns: 100px 80px minmax(0, 1fr);')
  })

  it('多级表头按层级分行（组列跨列、叶子列补行高）', () => {
    const groupColumns: LhTableColumn[] = [
      {
        prop: 'info',
        label: '基础信息',
        children: [
          { prop: 'name', label: '姓名', width: 100 },
          { prop: 'age', label: '年龄', width: 80 },
        ],
      },
      { prop: 'city', label: '城市' },
    ]
    const header = buildTableHeader(
      { ...base, columns: groupColumns },
      initialState(),
    )
    expect(header.rows).toHaveLength(2)
    const groupCell = header.rows[0][0]
    expect(groupCell.label).toBe('基础信息')
    expect(groupCell.isLeaf).toBe(false)
    expect(groupCell.style).toContain('grid-column: 1 / span 2;')
    // 叶子列 rowspan 补齐到最大深度
    const leafCell = header.rows[1][0]
    expect(leafCell.isLeaf).toBe(true)
    expect(leafCell.style).toContain('grid-row: 2 / span 1;')
    expect(leafCell.leafIndex).toBe(0)
  })

  it('排序行：同列 asc → desc → 无循环（share sortTableRows / cycleSortOrder 真源）', () => {
    expect(buildSortedRows(base, { ...initialState() }).map((r) => r.id)).toEqual([1, 2, 3])
    const asc = toggleTableSort(base, initialState(), 'age')
    expect(asc).toEqual({ sortProp: 'age', sortOrder: 'asc' })
    expect(
      buildSortedRows(base, { ...initialState(), sortProp: 'age', sortOrder: 'asc' }).map((r) => r.age),
    ).toEqual([24, 28, 30])
    const desc = toggleTableSort(base, { ...initialState(), sortProp: 'age', sortOrder: 'asc' }, 'age')
    expect(desc).toEqual({ sortProp: 'age', sortOrder: 'desc' })
    const none = toggleTableSort(base, { ...initialState(), sortProp: 'age', sortOrder: 'desc' }, 'age')
    expect(none).toEqual({ sortProp: undefined, sortOrder: undefined })
    // 非排序列不响应
    expect(toggleTableSort(base, initialState(), 'name')).toEqual({
      sortProp: undefined,
      sortOrder: undefined,
    })
  })

  it('筛选行：列间 AND、列内 OR（share filterTableRows 真源）', () => {
    const { filtered, payload } = commitTableFilter(
      base,
      initialState(),
      'city',
      ['杭州'],
    )
    expect(payload).toEqual({ prop: 'city', values: ['杭州'] })
    const rows = buildSortedRows(base, { ...initialState(), filtered })
    expect(rows.map((r) => r.id)).toEqual([1, 3])
    // 受控 filteredValues 优先于内部态
    expect(resolveFiltered({ ...base, filteredValues: { city: ['北京'] } }, initialState())).toEqual({
      city: ['北京'],
    })
  })

  it('筛选面板：克隆当前选中态为草稿，确定才写回（单选 / 多选）', () => {
    const open = buildFilterPanel(
      base,
      { ...initialState(), openFilterProp: 'city', draftValues: ['杭州'] },
      { left: 10, top: 20 },
    )
    expect(open.open).toBe(true)
    expect(open.multiple).toBe(true)
    expect(open.options[0].checked).toBe(true)
    expect(open.options[1].checked).toBe(false)
    expect(open.style).toContain('position: fixed;')
    expect(open.style).toContain('left: 10px;')
    expect(open.style).toContain('top: 20px;')
    expect(open.title).toBe('筛选')
    expect(open.confirmText).toBe('确定')
    expect(open.resetText).toBe('重置')
    // 测量失败回退绝对定位
    const fallback = buildFilterPanel(base, { ...initialState(), openFilterProp: 'city' }, null)
    expect(fallback.style).toContain('position: absolute;')
    // 未打开时为空面板
    expect(buildFilterPanel(base, initialState(), null).open).toBe(false)
    // 草稿切换 / 单选设值
    expect(toggleDraftValue({ ...initialState(), draftValues: ['杭州'] }, '北京')).toEqual(['杭州', '北京'])
    expect(toggleDraftValue({ ...initialState(), draftValues: ['杭州', '北京'] }, '杭州')).toEqual(['北京'])
  })

  it('filterMultiple=false 时单选', () => {
    const single = { ...base, columns: [{ ...columns[2], filterMultiple: false }] }
    const panel = buildFilterPanel(single, { ...initialState(), openFilterProp: 'city' }, null)
    expect(panel.multiple).toBe(false)
  })

  it('完整视图：sticky 偏移 / 行网格 / 空态 / 斑马纹内联底色', () => {
    const view = buildTableView(base, initialState())
    expect(view.classes).toContain('lh-table')
    expect(view.classes).toContain('lh-table--default')
    expect(view.isEmpty).toBe(false)
    expect(view.emptyText).toBe('暂无数据')
    expect(view.isVirtual).toBe(false)
    expect(view.bodyStyle).toBe('')
    // 横向滚动内层宽度 = 全 px 列宽之和（无宽列不设宽度）
    expect(getTableInnerWidth(base)).toBeUndefined()
    expect(getTableInnerWidth({ ...base, columns })).toBeUndefined()
    const allPx = getTableInnerWidth({
      ...base,
      columns: [
        { prop: 'name', label: '姓名', width: 100 },
        { prop: 'age', label: '年龄', width: '80px' },
      ],
    })
    expect(allPx).toBe('180px')
    // 固定列 sticky 偏移落入单元格（share getStickyOffsets 真源）
    const firstCell = view.rows[0].cells[0]
    expect(firstCell.classes).toContain('lh-table__cell--fixed-left')
    expect(firstCell.style).toContain('left: 0px;')
    // 斑马纹：奇偶修饰类由端侧预计算补类，底色由 share 的
    // .lh-table--stripe .lh-table__row--even 规则承载
    const striped = buildTableView({ ...base, stripe: true }, initialState())
    expect(striped.rows[0].classes).toBe('lh-table__row')
    expect(striped.rows[1].classes).toContain('lh-table__row--even')
    expect(striped.classes).toContain('lh-table--stripe')
  })

  it('空数据渲染空态', () => {
    const view = buildTableView({ ...LH_TABLE_DEFAULTS }, initialState())
    expect(view.isEmpty).toBe(true)
    expect(view.rows).toEqual([])
  })

  it('虚拟滚动：height 触发，computeVisibleRange 切片 + translateY 窗口', () => {
    expect(isVirtualMode(base)).toBe(false)
    const virtual = { ...base, height: 200 }
    expect(isVirtualMode(virtual)).toBe(true)
    const view = buildTableView(virtual, { ...initialState(), viewportHeight: 200 })
    expect(view.isVirtual).toBe(true)
    expect(view.classes).toContain('lh-table--virtual')
    expect(view.bodyStyle).toContain('height: 200px;')
    expect(view.phantomStyle).toContain('height: 144px;')
    // 3 行 × 48px = 144，视口 200 全量渲染
    expect(view.rows).toHaveLength(3)
    // 滚动后切片
    const scrolled = buildTableView(virtual, {
      ...initialState(),
      viewportHeight: 100,
      scrollTop: 100,
    })
    expect(scrolled.rows.length).toBeLessThanOrEqual(3)
    expect(scrolled.windowStyle).toContain('translateY(')
    // 数字补 px：max-height 形态
    const maxView = buildTableView({ ...base, maxHeight: 200 }, initialState())
    expect(maxView.bodyStyle).toContain('max-height: 200px;')
    expect(getTableBodyStyle({ ...base, maxHeight: '40vh' })).toContain('max-height: 40vh;')
  })

  it('Date 列在 setData 前被 plain 化（无 Date 对象）', () => {
    const withDate: LhTableRow[] = [
      { id: 1, name: '张三', created: new Date('2026-11-05T00:00:00Z') },
    ]
    const withDateColumns: LhTableColumn[] = [
      ...columns,
      { prop: 'created', label: '创建日期' },
    ]
    const view = buildTableView(
      { ...base, data: withDate, columns: withDateColumns },
      initialState(),
    )
    const cell = view.rows[0].cells.find((c) => c.key === 'created')
    expect(typeof cell?.text).toBe('string')
    expect(cell?.text).toBe('2026-11-05')
    expect(() => JSON.stringify(view)).not.toThrow()
  })

  it('rowClick 载荷为纯数据（行视图带 plain 化后的 row）', () => {
    const view = buildTableView(base, initialState())
    const row = view.rows[0]
    expect(row.rowIndex).toBe(0)
    expect(row.key).toBe(1)
    expect(row.row.name).toBe('张三')
    expect(row.cells.map((c) => c.text)).toEqual(['张三', '30', '杭州'])
  })

  it('buildTableView 输出可直接喂 setData（无函数 / 无 Date）', () => {
    const view = buildTableView(base, { ...initialState(), sortProp: 'age', sortOrder: 'desc' })
    expect(() => JSON.stringify(view)).not.toThrow()
    // 排序后行序同步变化
    expect(view.rows.map((r) => r.row.age)).toEqual([30, 28, 24])
  })

  it('aria 排序态来自 share getTableSortAria：ascending / descending / none，不可排序列省略', () => {
    // 未排序：可排序列为 none
    const idle = buildTableHeader(base, initialState())
    const ageCell = idle.rows[0].find((c) => c.prop === 'age')
    const nameCell = idle.rows[0].find((c) => c.prop === 'name')
    expect(ageCell?.ariaSort).toBe('none')
    // 不可排序的 name 列输出空串（share 真源：!sortable 返回空属性包）
    expect(nameCell?.ariaSort).toBe('')
    // 升序 / 降序联动
    const asc = buildTableHeader(base, { ...initialState(), sortProp: 'age', sortOrder: 'asc' })
    expect(asc.rows[0].find((c) => c.prop === 'age')?.ariaSort).toBe('ascending')
    const desc = buildTableHeader(base, { ...initialState(), sortProp: 'age', sortOrder: 'desc' })
    expect(desc.rows[0].find((c) => c.prop === 'age')?.ariaSort).toBe('descending')
  })
})
