/**
 * table demo
 */
Page({
  data: {
    columns: [
      { prop: 'name', label: '姓名', width: 100 },
      { prop: 'age', label: '年龄', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: '城市', width: 120 },
    ],
    stripeColumns: [
      { prop: 'name', label: '姓名', width: 120 },
      { prop: 'age', label: '年龄', width: 100, align: 'right' },
      { prop: 'city', label: '城市', width: 140 },
      { prop: 'score', label: '成绩', width: 100, align: 'right' },
    ],
    sortColumns: [
      { prop: 'name', label: '姓名', width: 120 },
      { prop: 'age', label: '年龄', width: 100, align: 'center', sortable: true },
      {
        prop: 'city',
        label: '城市',
        width: 140,
        filters: [
          { text: '杭州', value: '杭州' },
          { text: '上海', value: '上海' },
          { text: '深圳', value: '深圳' },
        ],
      },
    ],
    fixedColumns: [
      { prop: 'name', label: '姓名', width: 100, fixed: 'left' },
      { prop: 'age', label: '年龄', width: 80 },
      { prop: 'city', label: '城市', width: 120 },
      { prop: 'score', label: '成绩', width: 80 },
      { prop: 'remark', label: '备注', width: 160 },
    ],
    rows: [
      { id: 1, name: '张三', age: 28, city: '杭州', score: 92 },
      { id: 2, name: '李四', age: 34, city: '上海', score: 85 },
      { id: 3, name: '王五', age: 22, city: '深圳', score: 78 },
      { id: 4, name: '赵六', age: 41, city: '杭州', score: 66 },
      { id: 5, name: '钱七', age: 30, city: '上海', score: 88 },
    ],
  },
  onSortChange(event: { detail?: { prop?: string; order?: string } }) {
    const d = event.detail ?? {}
    console.log('table sort', d.prop, d.order)
  },
  onFilterChange(event: { detail?: { prop?: string; values?: Array<string | number> } }) {
    const d = event.detail ?? {}
    console.log('table filter', d.prop, d.values)
  },
  onRowTap(event: { detail?: { row?: Record<string, unknown>; rowIndex?: number } }) {
    const d = event.detail ?? {}
    console.log('table row click', d.rowIndex, d.row)
  },
})
