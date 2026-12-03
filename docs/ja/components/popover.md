# Popover ポップオーバー

トリガー（デフォルトスロット）+ 気泡オーバーレイ（タイトル / コンテンツ）。表示は完全に受控です。

> 端末側適応：配置は placement プリセットクラス（純 CSS）で、DOM 計測はありません。
> hover/focus トリガーと遅延はマウス系のセマンティクスであるため、端末側では無視されます。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">タップして気泡を表示</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">気泡タイトル</div>
      <div class="lh-popover__content" style="font-size: 13px;">これは気泡コンテンツです</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-popover visible="{{visible}}" title="気泡タイトル" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">タップして気泡を表示</lh-button>
  <view>気泡コンテンツ（デフォルトスロット）</view>
</lh-popover>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（受控） | boolean | `false` |
| placement | 位置（top / bottom / left / right および -start/-end） | string | `top` |
| trigger | トリガー方式（端末側で有効なのは click のみ） | string | `click` |
| title | タイトル | string | — |
| width | 幅 | number / string | — |
| disabled | 無効化 | boolean | `false` |
| arrow | 矢印を表示 | boolean | `true` |
| popper-class | オーバーレイのカスタムクラス | string | — |
| show-after | 表示遅延 ms（端末側は即時反映に簡略化、契約として保持） | number | — |
| hide-after | 非表示遅延 ms（端末側は即時反映に簡略化、契約として保持） | number | — |
| z-index | 重ね順（未設定時はグローバル設定に従う） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガーと気泡コンテンツ（デフォルトスロットの内容は両カ所に同時に描画され、title がタイトルとして優先される） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onVisibleChange | 表示・非表示の変化 | `{ visible }` |
| onClose | 閉じる | — |
