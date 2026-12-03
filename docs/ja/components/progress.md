# Progress プログレスバー

線形プログレスバー：トラック + 塗りつぶし済みセグメント + パーセンテージ文字で、色 / 状態 / 線幅を設定できます。

> 端末側適応：`type="circle"` は **canvas 2d の実描画**（ベースリング + 進捗アーク、dpr で論理座標を収束）で行います（古い基盤ライブラリに canvas 2d node がない場合はサイレントスキップ）。canvas の `strokeStyle` は `var(--lh-*)` を解決しません——`color` の明示指定色が優先され、未設定時は status に応じた明色トークン fallback 定数をとります。**ダークモードでもアーク色は `.dark` に追随して切り替わりません**（ダーク対応が必要な場合は明示的に color を渡してください）。`color` は文字列のみ受け付けます（AXML では関数をバインドできないため）、関数フォームと `format` のカスタム文案は端末側でサポートされず、文字は固定でパーセンテージの切り捨て整数となります。

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

パーセンテージは share の `clampPercent` によって 0-100 にクランプされ、`percentage` が 100 に達すると状態が自動的に `success` と推導されます。

## カスタム色と状態

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

`color` 文字列は状態色より優先されます。`status` が明示指定された場合は、100 到達時の自動 success 推導は行われません。

## 線幅と文字の非表示

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| percentage | 進捗パーセンテージ（0-100、クランプ） | number | `0` |
| type | タイプ（line / circle、circle は canvas 2d の実描画） | string | `line` |
| status | 状態（normal / success / warning / exception；100 で自動 success） | string | `normal` |
| color | プログレスバーの色（文字列、関数は非対応） | string | — |
| stroke-width | 線幅（line 形態では高さ px） | number | `6` |
| width | circle 描画領域の幅（line 形態では消費されない、API 整合のため保持） | number | `126` |
| show-text | パーセンテージ文字を表示するか | boolean | `true` |

## Events

本コンポーネントは純粋な表示型で、出力イベントはありません。
