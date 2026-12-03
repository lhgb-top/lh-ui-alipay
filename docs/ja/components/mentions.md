# Mentions メンション

@ メンション入力フィールド：入力の末尾にある @ で候補パネルをトリガーし、
選択時に `prefix + label + スペース` を書き戻します（TDesign / Ant Design Mini
ともに提供）。

> 端末側の適応：カーソル位置は読み取れません（MP input の onInput にカーソルが
> 含まれないため）、一律にテキストの末尾をカーソルとみなします（「テキスト
> 末尾での @ トリガー」のみサポート、uniapp MP 分岐と同じ口径）；パネルは
> コンポーネントツリー内でインライン fixed style による位置決め +
> SelectorQuery の計測 + share popper の純粋数学を組み合わせることを推奨
> します；キーボードナビゲーションは提供しません（MP にキーボードイベントは
> ありません）。wxapp の update:model-value イベントは本端では change が
> 担います（ハイフン + コロンを含む名前は AXML でバインドできないため）。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="こんにちは @張三 " readonly />
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="@ を入力してメンションをトリガー"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在のテキスト（@ フラグメントを含む） | string | `''` |
| options | 候補メンバー（label はテキストに書き戻され、value は機械識別子；disabled 可） | array | `[]` |
| prefix | トリガー文字 | string | `@` |
| placeholder | プレースホルダー | string | `''` |
| disabled | 無効化 | boolean | `false` |
| multiline | 複数行（textarea 形態） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | テキストの変化 | `{ value }` |
| onSelect | 候補の選択 | `{ option }` |
| onVisibleChange | パネルの表示 / 非表示 | `{ visible }` |
