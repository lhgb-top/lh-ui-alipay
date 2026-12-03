# Alert アラート

ページ内で重要なメッセージを表示するために使います。セマンティックアイコンは
iconfont グリフで描画されます（ミニプログラムは svg をサポートしません）。

> `visible` は制御可能なプロパティです：クローズボタンをタップしても `close`
> イベントを発火するだけで、非表示にするかどうかは外側が決定します
> （dialog と同じ制御可能セマンティクス）。

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">情報ヒントのタイトル</div>
      <div class="lh-alert__description">これは説明文です</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">プレーンスタイル</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">クローズ可能</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-alert type="success" title="成功ヒント" description="説明文" show-icon></lh-alert>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | 表示するか（制御可能） | boolean | `true` |
| type | セマンティックタイプ（info / success / warning / danger） | string | `info` |
| title | タイトル | string | — |
| description | 補助テキスト（デフォルトスロットでも可） | string | — |
| closable | クローズ可能か | boolean | `false` |
| show-icon | セマンティックアイコンを表示するか | boolean | `false` |
| plain | 薄色のプレーンスタイルにするか | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 補助テキスト（description prop とどちらか一方） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClose | クローズボタンをタップ | — |
