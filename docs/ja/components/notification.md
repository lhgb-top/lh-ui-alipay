# Notification 通知

グローバルに通知メッセージを表示します。本コンポーネントは visible 駆動の
**単一条の通知**です（端末側ではマウントポイントサービスを提供せず）、
積み重ねは外側が複数の lh-notification を描画することで実現します。

> 表示 / 非表示は制御済み：閉じるボタン / 自動閉じるの時刻（`duration`）
> 到達では `close` イベントだけを発火し、実際に非表示にするかは外側が
> 決定します（alert / dialog と同じ制御口径）。`duration=0` では自動的に
> 閉じません。位置コンテナは fixed で四隅に配置します（share の
> isTopPosition / isRightPosition が寄せる方向を決定します）。
> アクセシビリティの役割：warning / danger → alert、info / success →
> status（支付宝の読み上げのサポート度は実機での実測によります）。

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">システム通知</div>
        <div class="lh-notification__content">これは通常の通知メッセージです</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-button type="primary" data-type="info" onClick="open">通常の通知</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'システム通知',
    message: 'これは通常の通知メッセージです',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（制御済み） | boolean | `false` |
| type | セマンティックタイプ（info / success / warning / danger） | string | `info` |
| title | タイトル | string | — |
| message | コンテンツの文案 | string | — |
| duration | 自動的に閉じるまでのミリ秒数（0 は自動で閉じない） | number | `4500` |
| position | 表示位置（top-left / top-right / bottom-left / bottom-right） | string | `top-right` |
| show-close | 閉じるボタンを表示するか | boolean | `true` |
| stack | 積み重ねのキュー（空でない配列で複数カードモードを有効化：同じコンテナに複数のカードを描画、オフセットは計測チェーン経由；close / click イベントの detail に index を付加） | array | `[]` |
| z-index | 重なり順（未設定時はグローバル設定を使用） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClose | 閉じる（閉じるボタンのタップ / 自動閉じるの時刻到達） | `{ reason }`（closeClick / timeout） |
| onClick | カードのタップ | — |
