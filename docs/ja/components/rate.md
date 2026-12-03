# Rate 評価

評価コンポーネントです。星形 glyph は iconfont のフォントノードで、full / half / empty の三状態は share BEM の色クラスで表現されます。

> value は受控：星形をタップすると `input` / `change` イベントが発火し、外層が書き戻します。
> 半星判定：allowHalf の場合、落点が星形要素の中点に対する相対位置（createSelectorQuery で `.lh-rate__star` ノードの矩形を計測）により整数星か半星かを決定します。計測失敗時は整数星にフォールバックします。
> texts[] の星ごとの文案は端末側でサポートされません。スコア文案は言語パックの「{n} 星」を使い、score-template で上書きできます。

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 星</span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 半星 + スコア文案

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 現在のスコア（受控） | number | `0` |
| max | 星の上限数 | number | `5` |
| allow-half | 半星を許可するか | boolean | `false` |
| readonly | 読み取り専用か | boolean | `false` |
| disabled | 無効化するか | boolean | `false` |
| show-text | スコア文案を表示するか | boolean | `false` |
| score-template | スコア文案テンプレート（'{n} 星' 形態） | string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | スコアの変化（v-model 経路） | `{ value }` |
| onChange | スコアの変化 | `{ value }` |
