# Table 表格

数据驱动表格：`columns` 列配置 + `data` 行数据，表头网格定位、排序与筛选后的行、
虚拟切片全部由 logic 层预计算喂 setData。

> 端上登记：斑马纹的 `:nth-child(even)` 在 share 样式净化期被改写为 `--even`
> 修饰类（ACSS 不支持 `:nth-*`），奇偶判定由端侧预计算补类。`sorter` /
> `formatter` / `filterMethod` 函数型 props 端上不支持（小程序 properties 不能
> 传函数），排序固定走数值 / 字符串比较、筛选按 prop 全等、单元格固定渲染
> `String(value)` 文本；列宽拖拽与键盘语义端上不存在。固定列 sticky 偏移按
> share 真源预计算，实际粘附表现以开发者工具实测为准。

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">姓名</div>
        <div class="lh-table__cell lh-table__cell--center">年龄</div>
        <div class="lh-table__cell">城市</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">张三</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">杭州</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">李四</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">上海</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">王五</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">深圳</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '姓名', width: 100 },
      { prop: 'age', label: '年龄', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: '城市', width: 120 },
    ],
    rows: [
      { id: 1, name: '张三', age: 28, city: '杭州' },
      { id: 2, name: '李四', age: 34, city: '上海' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

横向滚动由外层 scroll-view 承载；列宽数字为 px，全部可换算为 px 时内层按总宽撑开。

## 斑马纹与边框

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## 排序与筛选

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

排序点击循环 `asc → desc → 无`；筛选面板由表头触发器打开（定位经
`createSelectorQuery` 测量，失败回退表头行下方），确定 / 重置按钮写回筛选值
并触发 `filterChange`。筛选值受控时传 `filtered-values` 对象（按 prop 索引）。

```ts
{
  prop: 'city',
  label: '城市',
  filters: [
    { text: '杭州', value: '杭州' },
    { text: '上海', value: '上海' },
  ],
}
```

## 固定列与滚动

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

`fixed: 'left' / 'right'` 的叶子列预计算 sticky 偏移；设置 `height` 启用虚拟滚动
（行高为 `row-height`），`max-height` 仅限高滚动。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 行数据 | array | `[]` |
| columns | 列配置（children 配置即多级表头） | array | `[]` |
| height | 固定高度（设置后启用虚拟滚动） | number / string | — |
| max-height | 最大高度（超出滚动） | number / string | — |
| row-height | 行高（虚拟滚动开窗单位） | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | 斑马纹（--even 预计算类） | boolean | `false` |
| border | 边框 | boolean | `false` |
| size | 尺寸（default / small / large） | string | `default` |
| row-key | 行键字段（缺省回退行下标） | string | `id` |
| default-sort-prop | 初始排序字段 | string | — |
| default-sort-order | 初始排序方向（asc / desc） | string | — |
| default-filtered-values | 初始筛选值（按 prop 索引） | object | `{}` |
| filtered-values | 受控筛选值（传对象时受控） | object | — |

## 列配置（columns 项）

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| prop | 数据字段名 | string |
| label | 列标题 | string |
| width | 列宽（数字为 px） | number / string |
| align | 对齐（left / center / right） | string |
| fixed | 固定列（left / right，需配合 width） | string |
| sortable | 可排序 | boolean |
| filters | 列筛选选项（仅叶子列；text / value） | array |
| filter-multiple | 筛选面板是否多选（默认 true） | boolean |
| children | 子列（配置即多级表头） | array |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onSortChange | 排序切换 | `{ prop, order }`（order 为空表示取消排序） |
| onFilterChange | 筛选确定 / 重置 | `{ prop, values }` |
| onRowClick | 行点击 | `{ row, rowIndex }` |
