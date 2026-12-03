# DropdownItem ドロップダウン項目

独立したドロップダウンメニュー項目（command / disabled / divided）です。lh-dropdown の
データ駆動コンテナと組み合わせるか、自由に組み立てて使います。

> 端末側への適応：wxapp ではタップが parent relations 経由で command をコンテナに
> 発火します（hideOnClick の場合はコンテナが自動で閉じます）；支付宝端のコンテナは
> items データ駆動の単一コンポーネント（relations の登録面はありません）であり、
> 本コンポーネントは独立した宣言型コンポーネントです：タップは click { command } のみを発火し、
> 使用側が自身でコンテナと連動させます。

<div class="sim-frame">
  <div class="lh-dropdown__item">編集</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">削除</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">共有（無効）</div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">編集</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">削除</lh-dropdown-item>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| command | コマンド値（タップ時に click イベントで発火） | string / number | — |
| disabled | 無効化 | boolean | `false` |
| divided | 区切り線を表示 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | タップ（無効時は発火しない） | `{ command }` |
