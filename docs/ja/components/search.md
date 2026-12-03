# Search 検索

検索ボックス：input の検索セマンティクスのシェル（シェイプ + 検索キー + キャンセル）です。デバウンストリガー（画面内の複数回入力を一度の `modelValue` 書き戻しにマージ）、クラス名とクリア表示・非表示はすべて `@lh-ui/share/lib/core/search/logic` の純粋ロジックを消費します。入力はネイティブ input です（`confirm-type="search"`、`onConfirm` を `search` イベントにマッピング）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">キーワードを入力</span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は支付宝開発者ツールのプレビューで確認してください</p>

> **プラットフォーム差異（登録済み）**：検索キーはネイティブ input の `confirm-type="search"` + `onConfirm` で承接します（web 三端は Enter キー）。読み取り専用 / 無効状態でもクリアボタンは表示されません（純関数による派生で一致）。カスタムイベントのバインドは支付宝のキャメルケース規約に従います（`bindInput` / `bindSearch` など）。

## 基本的な使い方

```xml
<lh-search
  model-value="{{value}}"
  placeholder="キーワードを入力"
  aria-label="商品を検索"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## シェイプとキャンセルボタン

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="キャンセル" bindCancel="onCancel" />
```

`cancel-text` に空でない文字列が渡された場合のみキャンセルボタンが描画されます（タップで `cancel` イベントを発火）。

## 無効化と読み取り専用

```xml
<lh-search model-value="固定ワード" disabled="{{true}}" />
<lh-search model-value="読み取り専用ワード" readonly="{{true}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 検索ワード（受控） | `string` | `''` |
| placeholder | プレースホルダー文案 | `string` | `''` |
| shape | シェイプ | `"round" \| "square"` | `'round'` |
| clearable | 値があるときクリアボタンを表示 | `boolean` | `true` |
| disabled | 無効化 | `boolean` | `false` |
| readonly | 読み取り専用（フォーカス可能だが入力不可） | `boolean` | `false` |
| max-length | 最大入力長（0 = 切り詰めない） | `number` | `0` |
| cancel-text | キャンセルボタンの文案（未指定 / 空文字 = 描画しない） | `string` | `''` |
| aria-label | アクセシビリティ名（未指定時は placeholder / 値でフォールバック） | `string` | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| input | 検索ワードの変化（デバウンスマージ後の書き戻し；v-model 経路） | `{ value }` |
| search | 検索の送信（ネイティブ input confirm-type=search） | `{ value }` |
| cancel | キャンセルボタンのタップ | — |
| clear | クリアボタンのタップ（クリア後に空文字を書き戻し） | — |
| focus | フォーカス | — |
| blur | フォーカス外れ（外れる前にデバウンス待ちの値を flush） | — |

## アクセシビリティ

ルートノードは `aria-role="searchbox"` で、`aria-label` は未指定時に `aria-label > placeholder > 値` の順でフォールバックします。クリアボタンは独立した `aria-label="クリア"` を持ちます。
