# Step ステップ

独立したステップ表示のノード（円形アイコン + タイトル / 説明）です。lh-steps のデータ駆動コンテナと組み合わせるか、単独で組み立てて使用します。

> 端末側の適用：wxapp の位置パラメータ（index / status / clickable / lineLast）はコンテナが parent relations 経由で伝達します。支付宝端末ではコンテナが items データ駆動の単一コンポーネント（relations 登録のインターフェースがなく）、本コンポーネントは**独立した宣言型 props** に変更され、タップ時に select を発火して使用側がコンテナの current を書き戻します。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">注文</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">支払い</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">発送</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">受領</div></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-step title="支払い" description="支払い待ち" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル | string | `''` |
| description | 説明テキスト | string | `''` |
| icon | カスタムアイコン（フォールバックチェーンの最優先；finish ✓ / error ✕ / 番号の順にフォールバック） | string | `''` |
| index | ステップ番号（0 から；アイコンのフォールバックと select のコールバック引数に使用） | number | `-1` |
| status | ステップの状態（wait / process / finish / error） | string | `wait` |
| clickable | クリック可能（タップで select を発火） | boolean | `false` |
| line-last | 行の末尾項（接続線は --line-last クラスで除去） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onSelect | タップ（clickable の場合） | `{ index }` |
