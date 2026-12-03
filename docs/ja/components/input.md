# Input 入力フィールド

フローティング label 付きの入力フィールド（インタラクションは Material 3 の
floating label に一致、各端末で挙動を揃えています）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">ユーザー名</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="ユーザー名を入力してください">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">備考</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="無効状態" disabled>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-input label="ユーザー名" placeholder="ユーザー名を入力してください" value="{{value}}" onInput="onInput"></lh-input>
```

制御用法：`onInput` コールバック内で value を書き戻します（vue3 の v-model
セマンティクスと一致）：

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## label の位置

```xml
<lh-input label="メールアドレス" label-position="top"></lh-input>
<lh-input label="認証コード" label-position="left"></lh-input>
```

`float`（デフォルト、フローティング）/ `top` / `left` / `right` / `bottom` に対応します。

## 文字数カウント

```xml
<lh-input label="備考" maxlength="{{20}}" show-word-limit></lh-input>
```

## クリア可能 / 無効化 / パスワード

```xml
<lh-input label="検索" clearable></lh-input>
<lh-input label="パスワード" password></lh-input>
<lh-input label="読み取り専用" value="編集不可" disabled></lh-input>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 入力値（制御済み） | string | `''` |
| type | ネイティブ input のタイプ（text/number/idcard/digit） | string | `text` |
| size | サイズ（mini / small / medium / large / x-large） | string | グローバル設定または `medium` |
| label | label の文案 | string | — |
| label-position | label の位置 | string | `float` |
| placeholder | プレースホルダー | string | — |
| password | パスワードモード | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| clearable | クリア可能 | boolean | `false` |
| show-word-limit | 文字数カウントを表示 | boolean | `false` |
| maxlength | 最大長（-1 は無制限） | number | — |
| minlength | 最小長（カウント表示用） | number | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 入力 | `{ value }` |
| onChange | 値の変化（input と同じ） | `{ value }` |
| onFocus | フォーカス | — |
| onBlur | フォーカス外れ | — |
| onClear | クリアボタンのタップ | — |
