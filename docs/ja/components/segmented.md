# Segmented セグメント選択

少なくとも二つの選択肢セグメントを持つ切替グループで、ページ内のビュー切替によく使われます。選択肢は文字列の簡易記法か `{ label, value, disabled }` オブジェクト形式で指定できます。

> キーボードの方向キーナビゲーションは、端末側にキーボードイベントがないため実装しません。選択済みスライダーは純 CSS トランジション（share の `--checked` 修飾）で、テンプレートにスライダー要素は補いません。

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">日</div>
    <div class="lh-segmented__option">週</div>
    <div class="lh-segmented__option">月</div>
    <div class="lh-segmented__option">年</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: '日', value: 'day' },
      { label: '週', value: 'week' },
      { label: '月', value: 'month', disabled: true },
      { label: '年', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の値（受控 v-model） | string / number | — |
| options | 選択肢（文字列または { label, value, disabled }） | array | `[]` |
| disabled | グループ全体を無効化 | boolean | `false` |
| block | コンテナを埋めつくす（選択肢が幅を等分） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 選択の変化（v-model 経路） | `{ value }` |
| onChange | 選択の変化 | `{ value }` |
