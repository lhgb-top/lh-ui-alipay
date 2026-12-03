# Avatar アバター

アバター：画像、アイコン、テキストの三つの形態をサポートし、画像の読み込み
失敗時は自動で段階的にフォールバックします。

> 端内の差異：画像は `<image mode>` を使用し、`fit` の `scale-down` には
> 完全に等価なモードがないため、意味的に最も近い aspectFit を使用します
> （乖離は登録済みです）。

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## サイズと形状

```xml
<lh-avatar text="小" size="small"></lh-avatar>
<lh-avatar text="大" size="large"></lh-avatar>
<lh-avatar text="角" shape="square"></lh-avatar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| src | 画像アドレス；空の場合はアイコン、テキストの順にフォールバック | string | — |
| alt | 画像読み込み失敗時の代替テキスト、同時にアクセシビリティ名としても使用 | string | — |
| icon | アイコン名（src が空または読み込み失敗時に表示） | string | — |
| text | テキストアバターの内容（先頭一文字を表示） | string | — |
| shape | 形状（circle / square） | string | `circle` |
| size | サイズ（mini / small / medium / large / x-large；空文字列はグローバル設定のフォールバック） | string | グローバル設定または `medium` |
| fit | 画像のクロップモード（contain / cover / fill / none / scale-down） | string | `cover` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onError | 画像の読み込み失敗（コンポーネントは自動でアイコン / テキストにフォールバック済み） | — |
