# Drawer ドロワー

マスク付きのサイド / 全辺ドロワーです。スクロール貫通は `catchtouchmove` でインターセプトします。

> フォーカストラップ（focus-trap）は DOM のセマンティクスであり、端末側では意味を持ちません：`shouldDrawerTrapFocus` 契約は保持しますが無視されます。
> `size` 未設定時は direction に従い share のプリセット幅 / 高さを適用します。

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">ドロワータイトル</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">右側のドロワーのコンテンツ領域</div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-button onClick="open">ドロワーを開く</lh-button>

<lh-drawer visible="{{visible}}" title="ドロワータイトル" direction="right" onClose="onClose">
  <view>コンテンツ領域</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（制御） | boolean | `false` |
| title | タイトル | string | — |
| direction | 方向（right / left / top / bottom） | string | `right` |
| size | パネルサイズ（width / height、数値は px を補完；未設定時は direction に従い share のフォールバック 30%） | number / string | `30%` |
| mask-closable | マスクのタップで閉じる | boolean | `false` |
| show-close | 右上の閉じるボタンを表示 | boolean | `true` |
| lock-scroll | スクロールをロック（catchtouchmove） | boolean | `true` |
| close-on-esc | ESC で閉じる（端末側では無視） | boolean | `true` |
| z-index | 重ね順（未設定時はグローバル設定） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | コンテンツ領域 |
| footer | 底部の操作領域 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClose | 閉じる | `{ reason }`（maskClick / close） |
