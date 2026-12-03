# Popconfirm 確認バルーン

軽量な確認インタラクションで、dialog が操作の流れを中断するのを防ぎます。操作ボタンは lh-button を再利用します（share styles は `__actions` のレイアウトのみ管理）。

> 端末側適応：配置は placement プリセットクラス（純 CSS）で、hover トリガーと遅延は無視されます。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">削除</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">このレコードを削除してもよろしいですか？</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">キャンセル</button>
        <button class="lh-button lh-button--primary lh-button--small">削除</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="このレコードを削除してもよろしいですか？"
  confirm-text="削除"
  cancel-text="キャンセル"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">削除</lh-button>
</lh-popconfirm>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（受控） | boolean | `false` |
| type | ニュアンスタイプ（warning / info / danger / success） | string | `warning` |
| title | タイトル | string | — |
| confirm-text | 確認ボタンの文案（未設定時は locale に従う） | string | locale |
| cancel-text | キャンセルボタンの文案（未設定時は locale に従う） | string | locale |
| confirm-button-type | 確認ボタンのタイプ（primary / default など） | string | `primary` |
| placement | 位置 | string | `top` |
| trigger | トリガー方式（端末側で有効なのは click のみ） | string | `click` |
| disabled | 無効化 | boolean | `false` |
| show-icon | ニュアンスアイコンを表示 | boolean | `true` |
| popper-class | オーバーレイのカスタム class | string | `''` |
| show-after | 表示遅延 ms（端末側は即時反映に簡略化、契約として保持） | number | — |
| hide-after | 非表示遅延 ms（端末側は即時反映に簡略化、契約として保持） | number | — |
| z-index | 重ね順（未設定時はグローバル設定に従う） | number | グローバル設定 |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onConfirm | 確認 | — |
| onCancel | キャンセル | — |
| onVisibleChange | 表示・非表示の変化 | `{ visible }` |
| onClose | 閉じる | `{ reason }` |
