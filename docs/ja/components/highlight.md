# Highlight ハイライト

テキストのハイライト：キーワードに従って内容を通常テキストと命中 segment が
交互に並ぶ `segments` に分割します（logic 層で事前計算、AXML は関数を
呼び出せないため）、命中 segment は `lh-highlight__mark` クラスを持つ `text` ノード、
通常 segment は純粋な `text` ノードです。複数キーワード、大文字小文字の
正規化 / 区別、内容の截断、カスタム命中スタイルをサポートします
（web 三端の `<mark>` と視覚的に零分岐）。

> **プラットフォーム差異（登録）**：本端にプラットフォーム特化はありません——
> 分割 / クラス名 / アクセシビリティラベルはすべて share core の
> `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria` 純粋関数を
> 再利用します；命中 segment は `text` segment のループレンダリングです
> （web 三端は `<mark>` を使用）。

## 基本的な使い方

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## 複数キーワード

`keywords` は配列形式をサポートします；同じ位置で複数のキーワードが命中した場合は
最も長い一致を採ります：

```xml
<lh-highlight content="{{longText}}" keywords="{{['二つの血脈', '八倉一斉配信']}}" />
```

## 大文字小文字の区別

デフォルトでは大文字小文字を正規化します（命中 segment は元のテキストをそのまま出力）；
`case-sensitive` を有効にすると厳密に一致させます：

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## カスタム命中スタイル

`highlight-class` / `highlight-style` は命中 segment にパススルーされます
（`lh-highlight__mark` クラスの後に追加）：

```xml
<lh-highlight
  content="{{longText}}"
  keywords="二つの血脈"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## 内容の截断

`max-length`（>0）はまず内容を截断して省略記号を追加してから分割します
（省略記号の位置は安定し、キーワードの分布によってドリフトしません）：

```xml
<lh-highlight content="{{longText}}" keywords="八倉一斉配信" max-length="{{20}}" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| content | テキストの内容 | `string` | `''` |
| keywords | ハイライトするキーワード（文字列または配列） | `string \| string[]` | `[]` |
| case-sensitive | 大文字小文字を区別するか（デフォルトは正規化して一致） | `boolean` | `false` |
| highlight-class | 命中 segment のカスタムクラス名（`lh-highlight__mark` に追加） | `string` | `''` |
| highlight-style | 命中 segment のカスタムインラインスタイル | `string` | `''` |
| max-length | 内容の最大の長さ（>0 で截断して省略記号を追加、その後に分割） | `number` | `null` |
| highlight-label | アクセシビリティラベル（未指定時は内容の先頭 40 字の要約） | `string` | `''` |

## イベントなし

本コンポーネントは純粋な表示コンポーネントであり、イベントを発火しません。

## アクセシビリティ

ルートノードは `aria-role="text"` + `aria-label` で、デフォルトは内容の先頭 40 字の
要約を取り、`highlight-label` のカスタム指定が優先されます；
セグメント全体に命中がない場合、ルートのクラスに `--plain` が追加されます（装飾なし）。
