# Table テーブル

データ駆動のテーブル：`columns` 列設定 + `data` 行データ。ヘッダーのグリッド配置、
ソート・フィルター適用後の行、仮想スライスはすべて logic 層で事前計算され setData に渡されます。

> 端末側の登録：ストライプの `:nth-child(even)` は share のスタイル精製時に
> `--even` 修飾クラスへ書き換えられ（ACSS は `:nth-*` をサポートしないため）、
> 奇偶判定は端末側で事前計算してクラスを補います。`sorter` /
> `formatter` / `filterMethod` の関数型 props は端末側でサポートされません
> （ミニプログラムの properties は関数を渡せないため）。ソートは数値 /
> 文字列比較に固定、フィルターは prop の完全一致、セルは `String(value)`
> テキストの固定描画となります。列幅のドラッグとキーボード操作は端末側に
> 存在しません。固定列の sticky オフセットは share の真源に基づき事前計算
> されますが、実際の粘着挙動は開発者ツールでの実測を基準にしてください。

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">氏名</div>
        <div class="lh-table__cell lh-table__cell--center">年齢</div>
        <div class="lh-table__cell">都市</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">山田</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">杭州</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">佐藤</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">上海</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">鈴木</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">深セン</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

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
      { prop: 'name', label: '氏名', width: 100 },
      { prop: 'age', label: '年齢', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: '都市', width: 120 },
    ],
    rows: [
      { id: 1, name: '山田', age: 28, city: '杭州' },
      { id: 2, name: '佐藤', age: 34, city: '上海' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

横方向のスクロールは外側の scroll-view が担います。列幅の数値は px で、
すべて px に換算可能な場合は内側が合計幅に合わせて広がります。

## ストライプとボーダー

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## ソートとフィルター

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

ソートはタップごとに `asc → desc → なし` の順に切り替わります。フィルターパネルは
ヘッダーのトリガーから開きます（位置は `createSelectorQuery` で測定し、失敗時は
ヘッダー行の下にフォールバック）。確認 / リセットボタンがフィルター値を書き戻し、
`filterChange` を発火します。フィルター値を制御する場合は `filtered-values`
オブジェクト（prop をインデックスとする）を渡します。

```ts
{
  prop: 'city',
  label: '都市',
  filters: [
    { text: '杭州', value: '杭州' },
    { text: '上海', value: '上海' },
  ],
}
```

## 固定列とスクロール

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

`fixed: 'left' / 'right'` の葉列には sticky オフセットを事前計算します。
`height` を設定すると仮想スクロールが有効になり（行の高さは `row-height`）、
`max-height` は高さ制限のみのスクロールになります。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | 行データ | array | `[]` |
| columns | 列設定（children を設定するとマルチレベルヘッダー） | array | `[]` |
| height | 固定高（設定すると仮想スクロールを有効化） | number / string | — |
| max-height | 最大高（超過でスクロール） | number / string | — |
| row-height | 行の高さ（仮想スクロールのウインドウ単位） | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | ストライプ（--even 事前計算クラス） | boolean | `false` |
| border | ボーダー | boolean | `false` |
| size | サイズ（default / small / large） | string | `default` |
| row-key | 行のキー項目（未設定時は行インデックスにフォールバック） | string | `id` |
| default-sort-prop | 初期ソート項目 | string | — |
| default-sort-order | 初期ソート方向（asc / desc） | string | — |
| default-filtered-values | 初期フィルター値（prop をインデックスとする） | object | `{}` |
| filtered-values | 制御されたフィルター値（オブジェクトを渡すと制御モード） | object | — |

## 列設定（columns の項目）

| フィールド | 説明 | 型 |
| --- | --- | --- |
| prop | データ項目名 | string |
| label | 列のタイトル | string |
| width | 列幅（数値は px） | number / string |
| align | 配置（left / center / right） | string |
| fixed | 固定列（left / right、width との併用が必要） | string |
| sortable | ソート可 | boolean |
| filters | 列のフィルター選択肢（葉列のみ、text / value） | array |
| filter-multiple | フィルターパネルを複数選択にするか（デフォルト true） | boolean |
| children | 子列（設定するとマルチレベルヘッダー） | array |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onSortChange | ソート切り替え | `{ prop, order }`（order が空はソート解除を意味） |
| onFilterChange | フィルター確定 / リセット | `{ prop, values }` |
| onRowClick | 行のクリック | `{ row, rowIndex }` |
