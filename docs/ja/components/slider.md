# Slider スライダー

指定された数値区間内をドラッグして数値を選択します。刻み、区間（デュアルスライダー）、無効化をサポートします。

> value は制御可能：ドラッグ中は `input` イベント、指を離すと `change` イベントが発火します。完全に制御するには使用側で value を書き戻す必要があります（lh-input と同様）。
> 端末側にキーボードとマウスはありません：ドラッグは touch イベント経由で行われ、onTouchStart がトラックの boundingClientRect（createSelectorQuery）をキャッシュし、move はキャッシュからパーセンテージを算出します。catchTouchMove がページのスクロールを阻止します。
> vertical の縦向き状態は端末側でサポートされていません。

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 区間モード

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 現在値（range の場合は [開始, 終点]；null は min に収束） | number / [number, number] | `null` |
| min | 最小値 | number | `0` |
| max | 最大値 | number | `100` |
| step | ステップ | number | `1` |
| disabled | 無効化するか | boolean | `false` |
| range | 区間モード（デュアルスライダー）にするか | boolean | `false` |
| show-input | 右側に現在値を表示するか | boolean | `false` |
| size | サイズ（small / medium / large） | string | グローバル設定 / `medium` |
| marks | 刻み（{ 数値: テキスト }） | object | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | ドラッグ中の値変化（v-model 経路） | `{ value }` |
| onChange | 指を離した時の確定値 | `{ value }` |
