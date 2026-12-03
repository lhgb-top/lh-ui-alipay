# Tooltip ツールチップ

軽量なテキストバルーンです。内容は `content` prop で渡します。表示は完全に制御されます。

> 端末側の適応：配置は placement のプリセットクラス（純 CSS）です。
> hover トリガーと showDelay / hideDelay はマウスのセマンティクスのため、
> 端末側では無視されます。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">タップしてヒントを表示</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">これはテキストヒントです</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tooltip visible="{{visible}}" content="これはテキストヒントです" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">タップしてヒントを表示</lh-button>
</lh-tooltip>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（制御） | boolean | `false` |
| content | テキスト内容 | string | — |
| placement | 位置（top / bottom / left / right および -start / -end） | string | `top` |
| trigger | トリガー方式（端末側で有効なのは click のみ） | string | `click` |
| effect | テーマ（dark / light） | string | `dark` |
| max-width | 最大幅 | number / string | — |
| show-delay | 表示遅延 ms（端末側は即時反映に簡略化、契約は保持） | number | — |
| hide-delay | 非表示遅延 ms（端末側は即時反映に簡略化、契約は保持） | number | — |
| disabled | 無効化 | boolean | `false` |
| z-index | 重ね合わせ順（未設定時はグローバル設定） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー（内容は content prop で渡す） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onVisibleChange | 表示の変化 | `{ visible }` |
| onClose | 閉じる | — |
