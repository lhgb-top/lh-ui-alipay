# Icon アイコン

ミニプログラムは `<svg>` をサポートしないため、アイコンは **iconfont フォント**で
提供します（base64 をインライン埋め込み、外部フォントファイルへの依存なし）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 使用前に `app.acss` で `@lh-ui/alipay/dist/icon/iconfont.acss` をインポートしてください（インストールドキュメントを参照）。

## サイズ

`size` が数値の場合は px でレンダリングします（`fontSize`）：

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 色

色はインライン `style` で指定します（ACSS には currentColor 継承のセマンティクスが
なく、class 経由では色を渡せません）：

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| name | アイコン名（share の `LH_ICON_SVGS_CONST` のリスト） | string | — |
| size | サイズ（数値は px） | number / string | 継承されるフォントサイズ |
| color | 色（CSS color 値） | string | 継承される色 |

## 説明

アイコンのソースは `@lh-ui/share` の `src/core/icon/svgs.ts` にあり、
本リポジトリの `build:iconfont` が base64 ttf にコンパイルします。
アイコンの追加は share を変更した上で、ビルドを再実行してください。
