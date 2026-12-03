# Barcode バーコード

一次元バーコード：`<canvas type="2d">` キャンバスに share core の
`encodeBarcode` → `drawBarcodeToCanvas` の純粋描画を担わせます
（CODE128 A/B/C サブセットの自動選択、EAN-13 のチェックデジットの真源は
web 端と同源です）。キャンバス幅はルートコンテナの実測幅を採用し
（バーモジュールの辺長 = 幅 / モジュール総数）、可読数字は独立した
`<text>` ノードとします。純粋な表示コンポーネントで、イベントはありません。

> **プラットフォーム差異（登録済み）**：share の `__svg` 形態は web 端向けです。
> 本端では canvas 2d で同一のモジュールビット配列を消費します。canvas の
> コンテキスト取得経路は本リポジトリの lh-qrcode に揃えます
> （`SelectorQuery.fields({ node: true })` + dpr + `ctx.scale`）。
> canvas 2d の `fillStyle` は `var(--lh-*)` を解決しません：
> `color` / `bg-color` を明示的に渡さない場合、明色トークンと同源の
> フォールバック定数を使用します（ダークモードで canvas のコード色は
> `.dark` に追随して切り替わりません。ダークなコードが必要な場合は
> 明示的に `color` を渡してください）。ルートコンテナの計測失敗時
> （query なし / 幅 0）は固定幅形態にフォールバックします
> （`modules × 2px / モジュール`）。

## 基本的な使い方

`value` はエンコードするテキストです（CODE128 は ASCII のみサポート）：

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`：`value` は 12 桁または 13 桁の数字です。12 桁の場合は
チェックデジットが自動で補われ、13 桁でチェックが通らない場合は
空状態にダウングレードします（`console.warn` で警告 + キャンバスをクリア）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## バーの高さとクワイエットゾーン

`height` はバーの高さ px（デフォルト 64）、`margin` は左右のクワイエット
ゾーンのモジュール数（デフォルト 10）です：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 可読数字

`show-text` はデフォルトで `false` です。有効にするとキャンバスの下部に
等幅フォントの数字を描画します（EAN-13 の場合はチェックデジットを含む
13 桁、CODE128 の場合は原文）：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## カスタム前景 / 背景色

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 不正入力のダウングレード

CODE128 に非 ASCII 文字（中国語など）が含まれる場合、または EAN-13 の
チェックが通らない場合、`encodeBarcode` はエラーを投げます（share 契約）。
コンポーネント層はこれをガードして空状態にダウングレードします：
`console.warn` で警告 + キャンバスをクリアし、ページの描画は阻害しません。

## アクセシビリティ

ルートノードに `aria-role="img"` + `aria-label` を設定します。コード値は
32 文字を超えると切り詰め + 省略記号を付け、空値の場合は locales の
「バーコード」のフォールバックセマンティクスを使用します。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | エンコード内容（EAN-13 の場合は 12/13 桁の数字） | `string` | `''` |
| type | エンコード方式 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | バーの高さ px | `number` | `64` |
| margin | 左右のクワイエットゾーンのモジュール数 | `number` | `10` |
| color | 前景色（バー） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| show-text | 下部の可読数字 | `boolean` | `false` |

## イベントなし

本コンポーネントは純粋な表示コンポーネントで、イベントを発火しません。
