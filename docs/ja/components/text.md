# Text テキスト

タイポグラフィレベル / セマンティック色 / 真偽値修飾 / 省略 / コピーを備える
テキストコンポーネントです（Ant Design Mini / Vant / TDesign いずれも提供）。

> 端末側の適応：view にはテキスト装飾の描画能力がないため、underline 修飾は
> logic 層のインライン style で `<text>` の内容ノードに適用されます。
> copyable は `copy-text` をコピー内容のソースとします（MP ではスロットの
> テキストを検出できないため）。コピーは `my.setClipboard` を経由し、
> 成功後にテキストが一時的に「已复制」に切り替わります。

<div class="sim-frame">
  <div class="lh-text lh-text--h1">h1 レベルの見出しテキスト</div>
  <div class="lh-text lh-text--h2">h2 レベルの見出しテキスト</div>
  <div class="lh-text lh-text--p">本文テキスト（p レベル）。</div>
  <div class="lh-text lh-text--caption">説明テキスト（caption レベル）。</div>
  <div class="lh-text lh-text--secondary">二次テキスト</div>
  <div class="lh-text lh-text--success">成功テキスト</div>
  <div class="lh-text lh-text--warning">警告テキスト</div>
  <div class="lh-text lh-text--danger">危険テキスト</div>
  <div class="lh-text lh-text--strong">太字テキスト</div>
  <div class="lh-text lh-text--underline">下線テキスト</div>
  <div class="lh-text lh-text--mark">マークテキスト</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">無効化テキスト</div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-text level="h2" type="danger">見出しテキスト</lh-text>
<lh-text ellipsis="{{true}}">一行省略テキスト……</lh-text>
<lh-text copyable copy-text="コピーする内容" onCopy="onCopy">コピー可能テキスト</lh-text>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| level | タイポグラフィレベル（h1~h6 / p / caption） | string | `p` |
| type | セマンティック色（default / secondary / success / warning / danger） | string | `default` |
| strong | 太字 | boolean | `false` |
| italic | イタリック | boolean | `false` |
| underline | 下線 | boolean | `false` |
| mark | ハイライトマーク | boolean | `false` |
| code | コード形態 | boolean | `false` |
| ellipsis | 省略：true は一行、数値は複数行の行数 | boolean / number | `false` |
| copyable | コピー可能（copy-text が内容のソース） | boolean | `false` |
| copy-label | コピーボタンのテキスト | string | `复制` |
| copy-text | コピー内容（端末内で唯一の確実なソース） | string | `''` |
| disabled | 無効化（コピーボタンを描画しない） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onCopy | コピー成功 | `{ text }` |
