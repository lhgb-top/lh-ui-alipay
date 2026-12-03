# BreadcrumbItem パンくず項目

独立したパンくずナビゲーション項目（リンク / テキスト + 区切り記号 +
折りたたみの省略記号）です。lh-breadcrumb のデータ駆動コンテナと組み合わせるか、
単独で組み立てて使用します。

> 端末側への適応：wxapp の位置パラメータ（index / isLast / isHidden /
> ellipsisBefore / separator）はコンテナが parent relations 経由で下发します。
> 支付宝端のコンテナは items データ駆動の単一コンポーネント（relations 登録面が
> ない）のため、本コンポーネントは**独立した宣言型 props** に変更しています。
> リンクジャンプは click を発火して利用者に委ね、to が空でない場合はコンポーネント
> 内で my.navigateTo を補発します。省略記号のタップは expand を発火して利用者が
> コンテナの展開状態を書き戻します。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">ホーム</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">注文センター</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">配送詳細</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-breadcrumb-item label="注文センター" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="現在のページ" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| label | 項目のテキスト（デフォルトスロットのフォールバックテキスト） | string | `''` |
| to | ジャンプ先アドレス（最終項でなく、空でない場合にリンクとして描画） | string | `''` |
| separator | 区切り記号 | string | `/` |
| index | 項目の序数（click のコールバック引数用） | number | `-1` |
| is-last | 最終項（現在のページ、テキストとして描画） | boolean | `true` |
| is-hidden | 折りたたみ時に非表示（a:if で描画をスキップ） | boolean | `false` |
| ellipsis-before | 折りたたみの省略記号を本項の前に描画するか | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | リンクをタップ | `{ to, index }` |
| onExpand | 省略記号ボタンをタップ | `{}` |
