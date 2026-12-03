# Qrcode QRコード

QRコード：`<canvas type="2d">` キャンバスが share core の `encodeQrcode` → `drawQrcodeToCanvas` の純粋描画を担います（エンコード / 誤り訂正 / マスクの最適選択の真源は web 端と同一ソースです）。canvas の幅・高さ = `size` px、単一モジュールのピクセル辺長 = `size /（一辺のモジュール数 + 両側のクワイエットゾーン）` です。純粋な表示コンポーネントで、イベントはありません。

> **プラットフォーム差異（登録済み）**：ミニプログラムテンプレートは SVG をサポートしません（share の `__svg` 形態は web 端向け）。本端では canvas 2d で同一のエンコード行列を消費します。canvas のコンテキスト取得経路は本倉の lh-chart / lh-circle-progress（`SelectorQuery.fields({ node: true })`）と整合しています。canvas 2d の `fillStyle` は `var(--lh-*)` を解決しません：`color` / `bg-color` が明示的に渡されない場合は明色トークンと同源のフォールバック定数を使います（ダークモードでも canvas のコード色は `.dark` に追随して切り替わりません。ダークなコードが必要な場合は明示的に `color` を渡してください）。`mask`（マスク）は share 内部の最適選択パラメータで props には公開されず、端末側は常に自動最適選択に固定されます。

## 基本的な使い方

`value` はエンコード対象のテキストです（UTF-8、中国語対応）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## サイズ

`size` はキャンバスの一辺の長さ（px）です：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## 誤り訂正レベル

`level` は `L` / `M` / `Q` / `H`（デフォルト `M`）です。レベルが高いほど誤り訂正能力が強くなり、同じテキストで必要なバージョンが大きくなる場合があります：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## バージョンとクワイエットゾーンの指定

`version` は 1-40（0 = 収容可能な最小バージョンを自動選択）、`margin` はクワイエットゾーンのモジュール数（デフォルト 4）です：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## カスタム前景 / 背景色

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 容量超過時のダウングレード

テキストが v40-`level` の容量を超える場合（2000+ バイトなど）、`encodeQrcode` がエラーを投げ、コンポーネント層の try/catch が空状態へダウングレードします：`console.warn` で警告しキャンバスをクリアしますが、ページの描画は止めません。

## アクセシビリティ

ルートノードは `aria-role="img"` + `aria-label` を持ちます。`label` がカスタムのアクセシブル名を提供し、未指定時は切り詰めた `value`（先頭 32 文字 + 省略記号）でフォールバックします：

```xml
<lh-qrcode value="{{payUrl}}" label="支払いQRコード" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | エンコードテキスト（UTF-8；空文字 = 空状態でクリア） | `string` | `''` |
| level | 誤り訂正レベル | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | バージョン 1-40（0 = 自動） | `number` | `0` |
| margin | クワイエットゾーンのモジュール数 | `number` | `4` |
| color | 前景色（モジュール色） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| size | キャンバスの一辺の長さ px | `number` | `120` |
| label | アクセシビリティのアクセシブル名 | `string` | `''` |

## Events

本コンポーネントは純粋な表示コンポーネントで、イベントを発火しません。
