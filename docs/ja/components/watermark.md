# Watermark ウォーターマーク

ウォーターマーク：保護対象のコンテンツに重なるタイル状のレイヤー
（`pointer-events:none` + 選択防止）。テキストと画像の二つのモードがあります。

> **プラットフォームの差異（登録）**：本端は **CSS グリッドのタイル** 形態に
> 統一されています（uniapp / wxapp と同一口径で、canvas tile なし）。
> view のグリッドセル + transform rotate でタイル配置し、タイル位置の
> 換算は share core の `layoutWatermarkCells` 純関数で行い、コンテナの
> サイズは createSelectorQuery でコンポーネントスコープの計測をします。
> web の三端は canvas の dataURL 背景タイルです。

## 基本的な使い方

```xml
<lh-watermark content="lh-ui ファミリー" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>保護対象のコンテンツ：ウォーターマークがこの領域に重なり、インタラクションを阻害しません。</text>
  </view>
</lh-watermark>
```

## 画像ウォーターマークと全画面

`image` は `content` より優先されます。`fullscreen` はビューポートを
覆います（fixed 配置）：

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | ウォーターマークのテキスト（複数行は `\n` で区切る）。image 未指定時に有効 | `string` | `''` |
| image | ウォーターマーク画像のアドレス。指定時は content より優先 | `string` | `''` |
| opacity | 全体の不透明度（0-1） | `number` | `0.15` |
| rotate | セルタイルの回転角度 | `number` | `-22` |
| gap-x | 水平間隔 px | `number` | `100` |
| gap-y | 垂直間隔 px（未指定時は gap-x を取得） | `number` | — |
| font-size | テキストの文字サイズ px（未指定時は watermark.fontSize トークンを取得） | `number` | — |
| font-color | テキストの色（未指定時は color.text.primary トークンを取得） | `string` | — |
| z-index | ウォーターマークレイヤーの重ね合わせ順（未指定時は zIndex.normal を取得） | `number` | — |
| fullscreen | true は全画面を覆う、false は直近の位置指定された親に絶対配置 | `boolean` | `false` |
| disabled | ウォーターマークを無効化（ウォーターマークレイヤーを描画しない） | `boolean` | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 保護対象のコンテンツ（ウォーターマークがその上に重なる） |

## アクセシビリティ

ウォーターマークレイヤーは `aria-hidden="true"`、ルートノードは
`aria-role="region"` + `aria-label` です。
