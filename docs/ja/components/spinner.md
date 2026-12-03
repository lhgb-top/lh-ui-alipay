# Spinner スピナー

軽量な回転式の読み込みインジケーターです（loading サービスのインライン形態。Vant / TDesign でも独立コンポーネントとして提供されています）。

> 端末側の適用：share の SVG ストロークリングは view + border の円環にダウングレードされ（三辺が currentColor + 左辺が透明 ≈ 72% の円弧）、回転アニメーションは share の `lh-spinner__circle` クラス（`lh-spinner-rotate` キーフレーム）を再利用します。share styles にサイズ修飾クラスはなく、直径は `LH_SPINNER_SIZE_PX` のインラインスタイルで指定します（mini=12 / small=14 / medium=20 / large=26 / x-large=40）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| size | サイズ（mini / small / medium / large / x-large。未知の値は medium にフォールバック） | string | `medium` |
| color | 色（省略時は currentColor を継承） | string | — |

## Events

コンポーネントは純粋な表示型で、出力イベントはありません。
