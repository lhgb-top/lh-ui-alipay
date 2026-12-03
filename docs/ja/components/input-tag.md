# InputTag タグ入力

タグ行 + インライン入力フィールドによるタグ入力（TDesign / Vant ともに提供）。

> 端末側の適応：enter はソフトキーボードの完了キー（onConfirm）経由、
> comma / space は入力値の末尾文字判定経由（MP に按鍵イベントはありません）；
> キーボードナビゲーション / backspace による末尾タグの削除は提供しません。
> wxapp の update:model-value イベントは本端では change が担います
> （ハイフン + コロンを含む名前は AXML でバインドできないため）。

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">国風</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="入力後に完了キー" readonly />
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="入力後に完了キー"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のタグ（制御済み：空でない場合に同期してミラーリング） | string[] | `[]` |
| trigger | 送信トリガーキー（enter / comma / space） | string | `enter` |
| placeholder | プレースホルダー | string | `''` |
| max | タグ上限（0 以下は制限なし） | number | `0` |
| allow-duplicate | 重複タグを許可 | boolean | `false` |
| readonly | 読み取り専用（入力フィールドと閉じるボタンを描画しない） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | タグの変化 | `{ value }` |
| onAdd | タグの追加 | `{ tag }` |
| onRemove | タグの削除 | `{ tag }` |
