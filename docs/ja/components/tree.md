# Tree ツリー

データ駆動のツリー：展開 / 選択 / チェックはすべてキーの集合
（`expanded-keys` / `selected-keys` / `checked-keys`）で駆動され、
チェックの連動（子孫 + 祖先の遡及）は share core の純関数が担います。

> 端末側の登録：展開の矢印は ▸ 文字 + `--expanded` の回転クラスです。
> チェックボックスは純 CSS の要素です（`__checkbox` の `::after`
> 擬似要素がチェック / 半選択の横棒を描画）。遅延読み込み（load
> コールバック）、仮想スクロール、キーボードナビゲーションは端末側で
> サポートされません（properties には関数を渡せない / キーボード
> イベントがないため）。長いリストは `max-height` + scroll-view で
> フォールバックします。

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">部門 A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">開発グループ</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">フロントエンド</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">バックエンド</span>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: '部門 A',
        children: [
          { key: '1-1', label: '開発グループ', children: [{ key: '1-1-1', label: 'フロントエンド' }] },
          { key: '1-2', label: '製品グループ' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

ノード本体のタップは展開と選択を同時にトリガーします（`expand-on-click-node` が
展開部分を制御、デフォルト true）。矢印のタップは展開のみを切り替えます。
制御モードでは `expanded-keys` / `selected-keys` / `checked-keys` の配列を渡し、
それ以外はコンポーネントの内部状態を使用します（`default-*` が初期値）。

## チェックと親子の非連動

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

デフォルトは親子連動です（半選択は CSS の擬似要素が横棒を描画）。
`check-strictly` の場合は各項目が独立した二値状態になります。

## スクロールコンテナ

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

`max-height` を設定すると scroll-view の縦スクロールで長いリストをフォールバックします。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | ツリーデータ（key / label / children / disabled / isLeaf?。isLeaf 未指定時は children の有無で葉ノードかを推論） | array | `[]` |
| show-checkbox | チェックボックスを表示するか | boolean | `false` |
| multiple | 複数選択か（false の場合はタップ選択が排他） | boolean | `false` |
| expand-on-click-node | ノード本体のタップで展開をトリガーするか | boolean | `true` |
| default-expanded-keys | 初期展開キー（非制御） | array | `[]` |
| expanded-keys | 展開キー（配列を渡すと制御） | array | — |
| default-selected-keys | 初期選択キー | array | `[]` |
| selected-keys | 選択キー（配列を渡すと制御） | array | — |
| default-checked-keys | 初期チェックキー | array | `[]` |
| checked-keys | チェックキー（配列を渡すと制御） | array | — |
| check-strictly | 親子の非連動 | boolean | `false` |
| disabled | ツリー全体の無効化 | boolean | `false` |
| max-height | コンテナの最大高（数値は px を補完。設定すると scroll-view を有効化） | number / string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onExpand | 展開の切り替え | `{ key, expanded, expandedKeys }` |
| onSelect | 選択の切り替え | `{ key, node, selectedKeys }` |
| onCheck | チェックの切り替え | `{ key, node, checkedKeys }` |
