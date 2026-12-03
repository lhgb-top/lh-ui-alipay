# Space 間隔

コンポーネント間で一貫した間隔を保ちます。プリセットの段階は spacing トークンにマッピングされ、ピクセル値もサポートします。

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">甲</button>
    <button class="lh-button lh-button--default lh-button--small">乙</button>
    <button class="lh-button lh-button--default lh-button--small">丙</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">垂直 large</button>
    <button class="lh-button lh-button--default lh-button--small">垂直 large</button>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-space size="small">
  <lh-button size="small">ボタン 1</lh-button>
  <lh-button size="small">ボタン 2</lh-button>
</lh-space>
```

## 垂直方向とカスタム間隔

```xml
<lh-space direction="vertical" size="large">
  <lh-button>最初の項目</lh-button>
  <lh-button>2 番目の項目</lh-button>
</lh-space>

<!-- ピクセル数 / [水平, 垂直] の配列（AXML リテラルとして直接渡し、data は不要） -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| direction | 配置方向（horizontal / vertical） | string | `horizontal` |
| size | 間隔：`small` / `medium` / `large` / ピクセル数 / [水平, 垂直] | string / number / number[] | `medium` |
| wrap | 折り返すか（水平方向のみ） | boolean | `true` |
| alignment | 整列（start / center / end / baseline） | string | `start` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 間隔コンテナの子項目 |
