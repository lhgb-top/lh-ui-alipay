# MenuItem メニュー項目

独立したナビゲーションメニュー項目（active / disabled の修飾）。lh-menu の
データ駆動コンテナと組み合わせるか、自由に組み立てて使用します。

> 端末側の適応：wxapp ではアクティブ態はコンテナが parent relations 経由で
> コンテキストをブロードキャストし、タップは relations 経由で
> { index, indexPath } を上方に通知します；支付宝端のコンテナは items
> データ駆動の単一コンポーネント（relations 登録のインターフェースがない）
> であるため、本コンポーネントは**独立した宣言型コンポーネント**として
> 実装します：active は利用者が直接指定します（index === コンテナの
> active）、タップは直接 click { index } を発火します；indexPath の祖先鎖は
> 端末側で収集できないため提供しません。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">ホーム</div>
    <div class="lh-menu-item">注文</div>
    <div class="lh-menu-item lh-menu-item--disabled">ユーザー（無効）</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">ホーム</lh-menu-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index | 一意識別子（click のコールバック引数；空文字列はタップ不可） | string | `''` |
| disabled | 無効化 | boolean | `false` |
| active | アクティブ態（index === コンテナの active の際に利用者が指定） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | タップ | `{ index }` |
