# Ellipsis テキスト省略

テキストの省略：複数行の CSS `line-clamp` を優先します（行数は `--lh-ellipsis-rows` CSS 変数で駆動）、
`position="middle"` は JS 截断（`truncateMiddle`、全端で共通）に進みます。展開 / 収納、
中間省略、カスタム action のシナリオをサポートします（単行の純粋な省略は引き続き Text コンポーネントの ellipsis を使用します）。

> **プラットフォーム差異（登録）**：本端にプラットフォーム特化はありません——end 位置は
> ACSS がサポートする `-webkit-line-clamp`、middle 位置は share core の `truncateMiddle` JS 截断に
> 進みます；截断と状態の換算はすべて share core の純粋関数を再利用します。

## 基本的な使い方

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## 制御された展開

`expanded` 属性を渡すと制御モードになります；`change` イベントは action のタップごとに発火し、
使用側はこれに基づいて `expanded` を書き戻せます：

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **イベントバインドの差異（登録）**：支付宝カスタムコンポーネントのイベントバインド属性は
> `onChange` / `onClickaction`（`on` + キャメルケースのイベント名、微信の `bind:change` ではありません）；
> 引数は `e.detail.expanded` を取ります。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | テキストの内容 | `string` | `''` |
| rows | 収納時に見える行数（>= 1；不正値は 1 に正規化） | `number` | `1` |
| expandable | 展開 / 収納 action をレンダリング | `boolean` | `false` |
| expanded | 展開状態（制御；未指定時は内部で管理） | `boolean` | — |
| action-text | action のテキスト（未指定時は i18n ellipsis.expand / collapse にフォールバック） | `string` | `''` |
| position | 截断位置：end は CSS line-clamp、middle は単行の JS 截断 | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | アクセシビリティラベル（未指定時は内容の先頭 40 字の要約） | `string` | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | 展開状態の変化（action のタップごと） | `{ expanded: boolean }` |
| clickaction | action のタップ（change と同時に発火） | `{}` |

## アクセシビリティ

action は独立した `text` ノード（`aria-role="button"`）で、`aria-expanded` が展開状態と同期します；
ルートノードは `aria-role="text"` + `aria-label` で、デフォルトは内容の先頭 40 字の要約を取ります。
