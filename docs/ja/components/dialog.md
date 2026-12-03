# Dialog ダイアログ

ページレベルのマスク付きポップアップ。スクロール貫通は `catchtouchmove` でインターセプトします（ミニプログラムに DOM の解法はありません）。

> ミニプログラムに ESC キーはなく、`close-on-press-escape` は宣言として保持（API の統一）しますが、端末側では機能しません。

<div class="sim-frame">
  <!-- mask クラスは fixed 配置、シミュレーター内では局所的な絶対配置にダウングレード -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">ヒント</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">このレコードを削除してもよろしいですか？</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">キャンセル</button>
        <button class="lh-button lh-button--primary lh-button--small">確定</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-button type="primary" onClick="open">開く</lh-button>

<lh-dialog visible="{{visible}}" title="ヒント" onClose="onClose">
  <view>コンテンツ領域</view>
  <view slot="footer">
    <lh-button onClick="onClose">キャンセル</lh-button>
    <lh-button type="primary" onClick="onConfirm">確定</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか | boolean | `false` |
| title | タイトル | string | — |
| width | 幅（数値は px を補完） | number / string | — |
| top | 上端からのオフセット | string | — |
| lock-scroll | スクロールをロック（マスクの catchtouchmove） | boolean | `true` |
| close-on-click-modal | マスクのタップで閉じる | boolean | `true` |
| close-on-press-escape | ESC で閉じる（端末側では無視） | boolean | `true` |
| position | 位置（top / center / bottom） | string | `center` |
| z-index | 重ね順（未指定時はグローバル設定 `getLhConfig().zIndex`） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | コンテンツ領域 |
| footer | 操作領域（ボタン行） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClose | 閉じる | `{ reason }`（modalClick / close） |
