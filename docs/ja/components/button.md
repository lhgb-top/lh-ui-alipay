# Button ボタン

よく使う操作ボタンです。`<button>` ネイティブタグのフォーム送信と支付宝の
オープン機能を保持しています。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">メインボタン</button>
    <button class="lh-button lh-button--success lh-button--medium">成功</button>
    <button class="lh-button lh-button--warning lh-button--medium">警告</button>
    <button class="lh-button lh-button--danger lh-button--medium">危険</button>
    <button class="lh-button lh-button--default lh-button--medium">デフォルトボタン</button>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-button type="primary">メインボタン</lh-button>
<lh-button type="success">成功</lh-button>
<lh-button type="warning">警告</lh-button>
<lh-button type="danger">危険</lh-button>
```

## 無効化とローディング中

```xml
<lh-button disabled>無効</lh-button>
<lh-button loading>読み込み中</lh-button>
```

## ブロック / 角丸 / 円 / プレーン

```xml
<lh-button block>ブロックボタン</lh-button>
<lh-button round>角丸</lh-button>
<lh-button circle>円</lh-button>
<lh-button plain>プレーン</lh-button>
```

## 支付宝のオープン機能

`open-type` は内蔵の `<button>` にそのまま渡します（getAuthorize / share など
支付宝のオープン機能で、微信端の getUserInfo / getPhoneNumber とは互換性が
ありません）。認可コールバックは `onOpentypeevent` でオリジナルの detail を
受け取ります：

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">認可を取得</lh-button>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | タイプ（default / primary / success / warning / danger / info） | string | `default` |
| size | サイズ（mini / small / medium / large / x-large） | string | グローバル設定または `medium` |
| plain | プレーンボタン | boolean | `false` |
| block | ブロックレイアウト | boolean | `false` |
| round | 角丸 | boolean | `false` |
| circle | 円形 | boolean | `false` |
| loading | 読み込み中 | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| open-type | 支付宝のオープン機能（内蔵 button にそのまま渡す） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ボタンのテキスト |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | タップ（無効 / 読み込み中は発火しない） | — |
| onOpentypeevent | 支付宝のオープン機能のコールバック | ネイティブイベント detail |
