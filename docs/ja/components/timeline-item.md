# TimelineItem タイムライン項目

独立したタイムライン項目（円点 + タイムスタンプ + 内容）。lh-timeline の
データ駆動コンテナと組み合わせるか、単独で組み立てます。

> 端末側の適応：wxapp の位置パラメーター（side / isLast / mode）はコンテナが
> parent relations 経由で渡します。支付宝端のコンテナは items データ駆動の
> 単一コンポーネント（relations の登録面がない）のため、本コンポーネントは
> **独立した宣言型 props** に切り替えています。接続線と円点は share の
> スタイルで描画されます（擬似要素 + クラス名）。

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">注文を作成</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">支払い成功</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">注文をクローズ</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">支払い成功</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">注文をクローズ</lh-timeline-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| timestamp | タイムスタンプのテキスト | string | `''` |
| type | 項目のセマンティックタイプ（primary / success / warning / danger。空 = デフォルトのメインカラー） | string | — |
| hollow | 中空の項目 | boolean | `false` |
| side | 項目の側（left / right。alternate モードは使用側が計算） | string | `left` |
| mode | コンテナのモード（left / alternate。登録用の契約で、クラス名は side 経由で表現） | string | `left` |
| is-last | 末尾項目（接続線は --last クラスで非表示） | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 項目の内容 |
| dot | 項目の円点のカスタマイズ |
