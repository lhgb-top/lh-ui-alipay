# Carousel カルーセル

横方向カルーセル：ネイティブ `swiper` のラップ（ジェスチャーは自作しない）、autoplay / interval / circular のマッピング +
change の発火を一元化し、dots は自描画（bottom はドキュメントフロー / overlay は重ね合わせ）。ページ番号の算出は
`@lh-ui/share/lib/core/carousel/logic` を利用します。

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    山水の最初のページ
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

> **プラットフォーム差異（登録）**：支付宝ネイティブ AXML にはスコープ付きスロットがなく、ページ内容は利用者がデフォルトスロットに
> **ネイティブ `swiper-item` を直接記述**（パススルー形態）し、ページ数は自描画 dots のために `count` 経由で渡します——
> web 三端の「デフォルトスロットの子要素から自動でページ数をカウント」/ uniapp の「items データ駆動」とは異なり、
> `show-arrow` は web デスクトップ向けの形態であり本端では描画されません。swiper のネイティブイベントはキャメルケース `onChange` で受け取ります。

## 基本的な使い方

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">最初のページ</view></swiper-item>
  <swiper-item><view class="page">2 ページ目</view></swiper-item>
  <swiper-item><view class="page">3 ページ目</view></swiper-item>
</lh-carousel>
```

## 自動カルーセルとループなし

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">最初のページ</view></swiper-item>
  <swiper-item><view class="page">2 ページ目</view></swiper-item>
  <swiper-item><view class="page">3 ページ目</view></swiper-item>
</lh-carousel>
```

## 制御（model-value）

書き戻しイベントは一律 `bindChange` に集約します（本倉では update:model-value のようなハイフン +
コロンを含むイベント名を AXML のキャメルケースでバインドできないという既定の口径です）。

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のページ番号（制御、未指定時は非制御で自動進行） | `number` | — |
| count | ページ数（自描画 dots 用、ページ内容はデフォルトスロットに swiper-item を直接記述） | `number` | `0` |
| autoplay | 自動カルーセルの間隔 ms（0 / 未指定 = 自動しない） | `number` | `0` |
| loop | ループで先頭に戻る（swiper の circular にマッピング） | `boolean` | `true` |
| indicator | インジケーターの形態 | `"dots" \| "none"` | `'dots'` |
| indicator-position | インジケーターの位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高さ px | `number` | `200` |
| show-arrow | web デスクトップ向けの左右矢印（本端では描画されず、契約上の枠のみ保持） | `boolean` | `false` |
| disabled | 無効化（グレーアウトし自動カルーセルを停止） | `boolean` | `false` |
| aria-label | アクセシビリティ名（未指定時はページ番号の読み上げ） | `string` | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | ページの切替（autoplay / タップ / プログラムによる current を一元化） | `{ value }` |
| input | 制御時のページ番号書き戻し（model-value 指定時に change に伴い発火） | `{ value }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default（デフォルト） | カルーセルページの内容：ネイティブ `swiper-item` を直接記述、各項目が 1 ページ |

## アクセシビリティ

- ルート要素 `aria-role="region"` + `aria-roledescription="carousel"`、アクセシブル名は
  `aria-label` またはページ番号の読み上げテキスト。dots の各点には `aria-label="n / total"`
