# Table 表格

資料驅動表格：`columns` 行配置 + `data` 列資料，表頭網格定位、排序與篩選後的列、
虛擬切片全部由 logic 層預計算餵 setData。

> 端上登記：斑馬紋的 `:nth-child(even)` 在 share 樣式淨化期被改寫為 `--even`
> 修飾類（ACSS 不支援 `:nth-*`），奇偶判定由端側預計算補類。`sorter` /
> `formatter` / `filterMethod` 函式型 props 端上不支援（小程式 properties 不能
> 傳函式），排序固定走數值 / 字串比較、篩選按 prop 全等、儲存格固定渲染
> `String(value)` 文字；行寬拖曳與鍵盤語義端上不存在。固定行 sticky 偏移按
> share 真源預計算，實際黏附表現以開發者工具實測為準。

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">姓名</div>
        <div class="lh-table__cell lh-table__cell--center">年齡</div>
        <div class="lh-table__cell">城市</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">張三</div>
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
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

橫向捲動由外層 scroll-view 承載；行寬數字為 px，全部可換算為 px 時內層按總寬撐開。

## 斑馬紋與邊框

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## 排序與篩選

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

排序點選循環 `asc → desc → 無`；篩選面板由表頭觸發器開啟（定位經
`createSelectorQuery` 測量，失敗回退表頭列下方），確定 / 重設按鈕寫回篩選值
並觸發 `filterChange`。篩選值受控時傳 `filtered-values` 物件（按 prop 索引）。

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

## 固定行與捲動

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

`fixed: 'left' / 'right'` 的葉子行預計算 sticky 偏移；設定 `height` 啟用虛擬捲動
（列高為 `row-height`），`max-height` 僅限高捲動。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 列資料 | array | `[]` |
| columns | 行配置（children 配置即多級表頭） | array | `[]` |
| height | 固定高度（設定後啟用虛擬捲動） | number / string | — |
| max-height | 最大高度（超出捲動） | number / string | — |
| row-height | 列高（虛擬捲動開窗單位） | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | 斑馬紋（--even 預計算類） | boolean | `false` |
| border | 邊框 | boolean | `false` |
| size | 尺寸（default / small / large） | string | `default` |
| row-key | 列鍵欄位（缺省回退列下標） | string | `id` |
| default-sort-prop | 初始排序欄位 | string | — |
| default-sort-order | 初始排序方向（asc / desc） | string | — |
| default-filtered-values | 初始篩選值（按 prop 索引） | object | `{}` |
| filtered-values | 受控篩選值（傳物件時受控） | object | — |

## 行配置（columns 項目）

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| prop | 資料欄位名 | string |
| label | 行標題 | string |
| width | 行寬（數字為 px） | number / string |
| align | 對齊（left / center / right） | string |
| fixed | 固定行（left / right，需配合 width） | string |
| sortable | 可排序 | boolean |
| filters | 行篩選選項（僅葉子行；text / value） | array |
| filter-multiple | 篩選面板是否多選（預設 true） | boolean |
| children | 子行（配置即多級表頭） | array |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onSortChange | 排序切換 | `{ prop, order }`（order 為空表示取消排序） |
| onFilterChange | 篩選確定 / 重設 | `{ prop, values }` |
| onRowClick | 列點選 | `{ row, rowIndex }` |
