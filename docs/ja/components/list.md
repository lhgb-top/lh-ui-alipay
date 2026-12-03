# List リスト

ボトム到達時の自動読み込み（ページネーションのストリーミング）：`scroll-view` が
担い（`scroll-y` + `lower-threshold` + `onScrollToLower`）、状態機械とボトム到達
ゲートは `@lh-ui/share/lib/core/list/logic` を消費します；loading インジケーターは
内蔵の `lh-spinner`、finished / error の文案は share の言語パック経由です。

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">山水 第一条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">花鳥 第二条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">人物 第三条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">これ以上ありません</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は支付宝開発者ツールのプレビューで確認してください</p>

> **プラットフォーム差異（登録）**：スクロール载体はコンポーネント自描きの
> `scroll-view` です（`height` prop でコンテナの高さを指定）；ページレベルの
> スクロール場面では利用者ページ自身が駆動します（コンポーネントは制御されて
> 動作します）。`empty-text` / empty スロットは、内容のカウントが取得できない
> （ミニプログラムのランタイムではデフォルトスロットの子ノードリストを取得
> できない）ため本端では機能せず、空態が必要な場合は `finished` + 自描きの
> `lh-empty` を使用してください。

## 基本的な使い方

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['山水 第一条', '花鳥 第二条'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // データを取得：項目を追加して loading=false；すべて取得したら finished=true；失敗したら error=true
      this.setData({ items: this.data.items.concat(['人物 第三条']), loading: false })
    }, 800)
  },
})
```

## 失敗時のリトライ

`error` 態では下部に「読み込み失敗、タップして再試行」を描画し、タップ後に
コンポーネントが `update:error` を書き戻し、再度 `load` をトリガーします
（利用者がデータを取得します）。

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| loading | 読み込み中（下部に loading スロットを描画、その間はボトム到達を繰り返し発火しない） | `boolean` | `false` |
| finished | すべて読み込み完了（下部に「これ以上ありません」を描画、ボトム到達の監視を停止） | `boolean` | `false` |
| error | 読み込み失敗（下部に再試行入口を描画、タップで再度 load を発火） | `boolean` | `false` |
| offset | ボトム到達のしきい値 px（scroll-view の lower-threshold にマッピング） | `number` | `100` |
| immediate-check | マウント直後に一度チェック（初回画面でボトム到達時に直接 load を発火） | `boolean` | `true` |
| height | スクロールコンテナの高さ px（0 = 設定せず、利用者側のコンテナ制約に委ねる） | `number` | `0` |
| empty-text | 空態の文案（本端では機能せず、契約上の枠だけ保持） | `string` | — |
| aria-label | アクセシビリティ名 | `string` | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| load | ボトム到達（またはマウント直後のチェック命中）：利用者がデータを取得後に loading/finished/error を更新 | — |
| update:error | error 態でリトライをタップした際に書き戻し（`{ value: false }`） | `{ value }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default（デフォルト） | リスト項目のコンテンツ |
| loading | 読み込み中のヒント（デフォルトは `lh-spinner`） |
| finished | 最下部のヒント（デフォルトは「これ以上ありません」を言語パック経由で描画） |
| error | 失敗のヒント（デフォルトは「読み込み失敗、タップして再試行」、タップで再度 load を発火） |

## アクセシビリティ

ルートノードは `aria-role="feed"`、`aria-label` が未指定の場合は share core の
`getListAria` が状態に応じてフォールバックの読み上げを生成します
（読み込み中 / 最下部到達 / 失敗のリトライ）。
