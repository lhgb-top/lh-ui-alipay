# Table

A data-driven table: `columns` column configuration + `data` row data; header grid layout, sorted and filtered rows, and virtual slicing are all precomputed by the logic layer and fed to setData.

> Platform notes: the zebra stripe's `:nth-child(even)` is rewritten to an `--even`
> modifier class during share style sanitization (ACSS does not support `:nth-*`),
> and odd/even is precomputed on-device to add the class. Function-typed props
> `sorter` / `formatter` / `filterMethod` are not supported on-device (mini-program
> properties cannot carry functions): sorting always uses numeric / string
> comparison, filtering matches a prop by strict equality, and a cell always renders
> the `String(value)` text; column-width dragging and keyboard semantics do not
> exist on-device. The sticky offsets of fixed columns are precomputed from the
> share source of truth; the actual sticky behavior should be verified in DevTools.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">Name</div>
        <div class="lh-table__cell lh-table__cell--center">Age</div>
        <div class="lh-table__cell">City</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Zhang San</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">Hangzhou</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Li Si</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">Shanghai</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Wang Wu</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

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
      { prop: 'name', label: 'Name', width: 100 },
      { prop: 'age', label: 'Age', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: 'City', width: 120 },
    ],
    rows: [
      { id: 1, name: 'Zhang San', age: 28, city: 'Hangzhou' },
      { id: 2, name: 'Li Si', age: 34, city: 'Shanghai' },
    ],
  },
  onRowTap(event) {
    console.log('row tap', event.detail?.rowIndex, event.detail?.row)
  },
})
```

Horizontal scrolling is carried by an outer scroll-view; column widths given as numbers are px, and when all of them are convertible to px the inner layer expands to the total width.

## Stripe and border

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## Sorting and filtering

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

Tapping a sort header cycles `asc → desc → none`; the filter panel is opened from the
header trigger (positioned via `createSelectorQuery` measurement, falling back to
below the header row on failure), and the confirm / reset buttons write the filter
values back and emit `filterChange`. For controlled filter values, pass a
`filtered-values` object (indexed by prop).

```ts
{
  prop: 'city',
  label: 'City',
  filters: [
    { text: 'Hangzhou', value: 'Hangzhou' },
    { text: 'Shanghai', value: 'Shanghai' },
  ],
}
```

## Fixed columns and scrolling

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

Leaf columns with `fixed: 'left' / 'right'` get precomputed sticky offsets; setting
`height` enables virtual scrolling (the row height is `row-height`), while
`max-height` only caps the scroll height.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Row data | array | `[]` |
| columns | Column configuration (children entries form a multi-level header) | array | `[]` |
| height | Fixed height (setting it enables virtual scrolling) | number / string | — |
| max-height | Max height (scrolls when exceeded) | number / string | — |
| row-height | Row height (the windowing unit of virtual scrolling) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | Zebra stripe (--even precomputed class) | boolean | `false` |
| border | Border | boolean | `false` |
| size | Size (default / small / large) | string | `default` |
| row-key | Row key field (falls back to the row index when absent) | string | `id` |
| default-sort-prop | Initial sort field | string | — |
| default-sort-order | Initial sort order (asc / desc) | string | — |
| default-filtered-values | Initial filter values (indexed by prop) | object | `{}` |
| filtered-values | Controlled filter values (controlled when an object is passed) | object | — |

## Column configuration (columns entries)

| Field | Description | Type |
| --- | --- | --- |
| prop | Data field name | string |
| label | Column title | string |
| width | Column width (numbers are px) | number / string |
| align | Alignment (left / center / right) | string |
| fixed | Fixed column (left / right; requires width) | string |
| sortable | Sortable | boolean |
| filters | Column filter options (leaf columns only; text / value) | array |
| filter-multiple | Whether the filter panel allows multiple selection (true by default) | boolean |
| children | Child columns (configuring them forms a multi-level header) | array |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onSortChange | Sort toggle | `{ prop, order }` (an empty order means the sort is cleared) |
| onFilterChange | Filter confirmed / reset | `{ prop, values }` |
| onRowClick | Row tap | `{ row, rowIndex }` |
