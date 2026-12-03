# InputNumber 数値入力

標準的な数値のみ入力を許可し、ステップボタン、境界クランプ、精度の収束をサポートします。

> value は制御済み：内蔵 `<input>` の onInput コールバック内で setData により
> 書き戻し `input` イベントを発火します。完全に制御するには利用者が value を
> 書き戻す必要があります（lh-input と同様）。
> 端末側にキーボードの上下キーとマウス長押し加速はありません：ステップは
> +/− ボタン（`controls`）経由でのみトリガーされます；blur 時に範囲外の値を
> [min, max] にクランプします。入力キーボードは `type="digit"`（小数点あり）です。

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 境界 / ステップ / 精度

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 現在値（null は空を示す、制御済み） | number / null | `null` |
| min | 最小値 | number | `-Infinity` |
| max | 最大値 | number | `Infinity` |
| step | ステップ幅 | number | `1` |
| precision | 数値精度（小数位） | number | — |
| size | サイズ（small / medium / large） | string | グローバル設定 / `medium` |
| disabled | 無効化するか | boolean | `false` |
| controls | +/− コントロールボタンを表示するか | boolean | `true` |
| placeholder | プレースホルダー | string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 値の変化（v-model 経路） | `{ value }` |
| onChange | 値の変化（blur 収束 / ステップ） | `{ value }` |
| onIncrease / onDecrease | ステップボタンのタップ | `{ value }` |
| onFocus / onBlur | フォーカス / フォーカス外れ（blur 時に境界へクランプ） | `{ value }`（blur） |
