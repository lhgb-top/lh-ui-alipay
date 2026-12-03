# CollapseItem 折りたたみ項目

単体の折りたたみパネル項目（ヘッダー + 矢印 + コンテンツ領域）。lh-collapse のデータ駆動コンテナと組み合わせるか、自由に組み合わせて使用します。

> 端末側の適用：wxapp の展開状態はコンテナから relations 経由で渡され（applyCollapseContext）、タップは
> relations に沿って key を投げ上げコンテナが一括で切替えます。支付宝端のコンテナは items データ駆動の単一コンポーネント（relations の登録面がない）であるため、
> 本コンポーネントは**独立した宣言型コンポーネント**としています：expanded は利用者が直接渡して下发し、
> ヘッダーのタップで toggle { key } を発火し利用者が書き戻します。高さのトランジションは組み込みません（a:if で直接開閉）。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第 1 項 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">これは第 1 項の折りたたみ内容です。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第 2 項（折りたたみ状態） <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-collapse-item title="第 1 項" name="1" expanded="{{expanded}}" onToggle="onToggle">
  折りたたみ内容
</lh-collapse-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル（title スロットのフォールバックテキスト） | string | `''` |
| disabled | 無効化（切替不可） | boolean | `false` |
| name | 一意のキー（未指定時は index の連番にフォールバック） | string / number | — |
| expanded | 展開状態（制御、ヘッダーのタップで toggle を発火し利用者が書き戻す） | boolean | `false` |
| index | 連番（name 未指定時にキーとしてフォールバック） | number | `-1` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onToggle | ヘッダーのタップ | `{ key }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | パネルの内容 |
| title | ヘッダーのタイトル（title prop にフォールバック） |
