# Switch スイッチ

自前で描画したビュー形態です（内蔵の `<switch>` スタイルはマルチプラットフォームで統一が難しいため、自前で描画して各端末の見た目を揃えています）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## テキスト付き / 状態

```xml
<lh-switch active-text="オン" inactive-text="オフ"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| checked | 選択状態（制御可能） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| loading | 読み込み中（クリック不可、回転アイコンを表示） | boolean | `false` |
| size | サイズ（mini / small / medium / large / x-large） | string | グローバル設定または `medium` |
| active-text | オンの時のテキスト | string | — |
| inactive-text | オフの時のテキスト | string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 切替 | `{ checked }` |
