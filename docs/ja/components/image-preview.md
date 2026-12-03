# ImagePreview 画像プレビュー

画像プレビュー：**ネイティブ API の薄いラッパーにダウングレード**します——
本端ではマスク / 画像層 / ジェスチャー領域を自描きせず、
拡大とスワイプは `my.previewImage` のネイティブ能力から無償で得られます；
コンポーネント本体は default スロット（トリガーのラップ位置）+ `open` / `close`
メソッドのみを担い、API 面は六端間の契約と整合します。

> **プラットフォーム差異（登録）**：web 三端は自描きプレビュー（portal + ジェスチャー）、
> 三つのミニプログラム端はネイティブ `previewImage` の薄いラッパーにダウングレードします
> （share core の同一のインデックス換算真源）。
> 支付宝の `my.previewImage` の `current` 引数は微信のような URL 文字列ではなく
> **urls のインデックス（number）**です（本端の `open(index)` のインデックスは share
> `resolveImagePreviewIndex` で正規化した後にそのまま渡されます）。
> `success` / `fail` コールバック：success → `model-value` を書き戻し `change` イベントを
> 発火；fail → サイレントに警告でフォールバック（コールバックのトリガーのタイミングは
> 支付宝開発者ツールでの実測を基準とします、R3）。`close()` は端差異です：
> 支付宝にはネイティブプレビューを閉じるプログラム的接口がないため、`close()` は
> `model-value = -1` を設定し `close` イベントを発火するだけです。
> `show-index` / `show-close` / `close-on-press-overlay` / `swipe-duration` /
> `min-zoom` / `max-zoom` は**プレースホルダー属性**です：六端間の API 面と
> 整合させるために宣言され、ネイティブプレビューは消費せず、効かないものとして登録します。

## 基本的な使い方

コンポーネントでトリガー（default スロット）をラップし、メソッド駆動で
ネイティブプレビューを呼び出します：

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">画像をプレビュー</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## 開始インデックスの指定

`open(index)` のインデックスは share `resolveImagePreviewIndex` で正規化されます：
`loop=true`（デフォルト）の場合、範囲外のインデックスは総数で剰余を取って折り返します
（負の値を含む）、`loop=false` の場合は最初 / 最後の枚にクランプします：

```ts
this.selectComponent('#preview').open(2) // 3 枚目から開く
this.selectComponent('#preview').open(4) // 3 枚の場合：loop ならインデックス 1 に折り返し、非 loop なら最後の枚にクランプ
```

## 閉じる

```ts
this.selectComponent('#preview').close()
```

端差異：支付宝にはネイティブで閉じる API がないため、`close()` は制御された状態を
書き戻す（`model-value = -1`）だけで `close` イベントを発火します。
登録はコンポーネントのヘッダーコメントを参照してください。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| images | 画像アドレスのリスト | `string[]` | `[]` |
| model-value | 現在のインデックス（制御；-1 = 閉じている） | `number` | `-1` |
| loop | ループでめくる | `boolean` | `true` |
| show-index | インデックスの表示（プレースホルダー、ネイティブプレビューは消費しない） | `boolean` | `true` |
| swipe-duration | スワイプアニメーションの時間 ms（プレースホルダー、ネイティブプレビューは消費しない） | `number` | `300` |
| close-on-press-overlay | マスクのタップで閉じる（プレースホルダー、ネイティブプレビューは消費しない） | `boolean` | `true` |
| show-close | 閉じるボタンを表示（プレースホルダー、ネイティブプレビューは消費しない） | `boolean` | `true` |
| min-zoom | ピンチズームの下限（プレースホルダー、ネイティブプレビューが拡大を自管理） | `number` | `1` |
| max-zoom | ピンチズームの上限（プレースホルダー、ネイティブプレビューが拡大を自管理） | `number` | `3` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| change | ネイティブプレビューの呼び出し成功時に発火（open の成功パス） | `{ index: number }` |
| close | `close()` の呼び出し時に発火 | `{}` |

## メソッド

`selectComponent` でコンポーネントのインスタンスを取得してから呼び出します：

| メソッド | 説明 | 引数 |
| --- | --- | --- |
| open | ネイティブプレビューを呼び出し、インデックスを正規化（デフォルト 0；loop で折り返し / 非ループはクランプ）した後に `my.previewImage` を呼び出し、成功時に `model-value` を書き戻し `change` を発火 | `index?: number` |
| close | 閉じる（端差異：ネイティブで閉じる API はなく、`model-value = -1` を設定し `close` を発火） | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガーのラップ位置（タップのロジックは使用側がバインドし、コンポーネントはインターセプトしない） |
