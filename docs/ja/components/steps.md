# Steps ステップ

ユーザーがフローに沿ってタスクを完了するように導くナビゲーションバーです。ステップデータは `items` prop 経由で渡します（データ駆動。スロットの子コンポーネントを置き換え）。接続線は share スタイルの擬似要素で描画し、末尾項は `--line-last` クラスで非表示にします。

> 横向きで折り返す場合の行末項は、等高による推測となります（端末側に DOM 計測はありません）。縦向きでは折り返しません。
> アイコンのルール：カスタム icon > finish のチェック（✓）> error のバツ（✕）> 番号。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">基本情報の入力</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">認証資料のアップロード</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">人工審査を待つ</span></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'ステップ 1', description: '基本情報の入力' },
      { title: 'ステップ 2', description: '認証資料のアップロード' },
      { title: 'ステップ 3', description: '人工審査を待つ' },
      { title: 'ステップ 4', description: '開通完了' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| current | 現在のステップのインデックス（0 から） | number | `0` |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| clickable | ステップをクリックしてナビゲーション可能にするか | boolean | `false` |
| status | すべてのステップを上書きする状態（未指定時は current から派生） | string（wait / process / finish / error） | — |
| items | ステップデータ（title / description / icon） | array | `[]` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | ナビゲーション可能なステップのタップ（current 経路） | `{ value }` |
| onChange | ナビゲーション可能なステップのタップ | `{ index }` |
