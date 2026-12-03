# Image 画像

画像コンテナ：切り抜きモード、遅延読み込み、失敗時のプレースホルダー、
ネイティブプレビューを備えます。

> 端内の差異：プレビューは `my.previewImage` ネイティブ API で行います
> （plus 端の自描きで拡大する Viewer は teleport + document に依存するため、
> ミニプログラムでは使用できず、提供しません）；切り抜きは `<image mode>` で行います。

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt プレースホルダー</div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="山水画"
  fit="cover"
></lh-image>
```

```css
/* demo-img：コンポーネントのサイズは使用側が指定します */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## タッププレビューと遅延読み込み

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="山水画"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="山水画" lazy></lh-image>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| src | 画像のアドレス | string | — |
| alt | 代替テキスト（アクセシビリティ名 + 読み込み失敗時のプレースホルダーテキスト） | string | — |
| fit | 切り抜きモード（contain / cover / fill / none / scale-down） | string | `cover` |
| preview | タップでプレビュー可能にするか（my.previewImage） | boolean | `false` |
| preview-src-list | プレビュー画像のリスト（未指定時は [src] に退化） | string[] | `[]` |
| lazy | 遅延読み込み（`<image>` ネイティブの lazy-load） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onError | 画像の読み込み失敗（コンポーネントは alt プレースホルダーに切り替え済み） | — |
| onClick | 画像のタップ | — |
