# Signature サイン

サインキャンバス：`<canvas type="2d">` が share core/signature の純粋描画を担います（touch → `toSignaturePoint` で正規化 → `drawSmoothSegment` で増分平滑化、書き終えは `drawStroke` で尾を補完、undo はスナップショット + `redrawSnapshot` の全量再描画）。ペン色 / 線幅 / 背景色 / 補助線 / 消しゴムのカスタマイズをサポートし、空状態のプレースホルダーと aria セマンティクスも完備しています。

> **プラットフォーム差異（登録済み）**：ミニプログラムテンプレートは DOM キャンバスをサポートしないため（share が web 端向けに持つ pointer イベント経路は利用不可）、本端では canvas 2d で同一の純関数を消費します。canvas のコンテキスト取得経路は本倉の lh-chart / lh-circle-progress / lh-qrcode と整合しています（`SelectorQuery.fields({ node: true })` + DPR による物理ピクセル整合）。
> **落点の非同期計測**：`onTouchStart` が `.fields({ rect: true })` でキャンバスの page 座標を計測します。計測完了前の move フレームはそのまま留まり、ページスクロール後にキャッシュが失効して落点を再計測します。**canvas の色取得制限**：`strokeStyle` は `var(--lh-*)` を解決しないため、`pen-color` が明示的に渡されない場合は明色トークンと同源のフォールバック定数を使います（ダークモードでも canvas のペン色は `.dark` に追随して切り替わりません。ダークなペンが必要な場合は明示的に `pen-color` を渡してください）。**エクスポートの差異**：web 端の `toDataURL` は同期的に dataURL を返しますが、ミニプログラム端の `Canvas.toDataURL` は端能力の実装に依存します（戻り値の形式は開発者ツールでの実測に依存します R3）。コンポーネント層は「文字列をそのまま渡す / Promise then」の双経路で互換性を確保し、統一的に `export` イベントで url を返します。**消しゴムのダウングレード**：`eraser` はコンポーネント層の `globalCompositeOperation = 'destination-out'` による消去で実装します。share のスナップショットは points のみを持ち筆跡モードを含まないため、undo 再描画時は**現在の eraser** で合成モードを統一し、過去の消しゴム筆跡は通常の墨色で再描画されます（正確な消去セマンティクスが必要な場合は `clear()` 後に書き直してください）。

## 基本的な使い方

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

書き始めで `start` を発火（`detail: { x, y }` はキャンバス座標）、移動中は `signing`（同 detail）、書き終えで `end` を発火します。

## メソッド

`selectComponent` 経由でコンポーネントのメソッドを呼び出します：

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // 最後の一筆を取り消す
  },
  onClear() {
    this.selectComponent('#signature').clear() // キャンバスをクリア
  },
  onExport() {
    // type のデフォルトは 'image/png'；quality は 0-1 の圧縮品質（jpeg で有効）
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

`toDataURL` の結果は `export` イベントで返されます（端末差異の登録は上記のヒントを参照）：

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` は現在筆跡がないかどうかを調べます（スナップショット口径 + `isCanvasBlank` のピクセルレベルフォールバック）。

## 補助線と背景色

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

補助線はキャンバスの下側 2/3 の位置にある水平な点線です。背景色はキャンバス全体を塗りつぶします（同時に空状態判定の底色になります）。

## 無効化と消しゴム

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

無効状態ではルートクラスに `--disabled` が重ねられ（`pointer-events: none` + グレーアウト）、書き始めてもイベントは一切発火しません。消しゴム状態では `--eraser` が重ねられ、消去合成モードで描画されます。

## アクセシビリティ

ルートノードは `aria-role="img"` + `aria-label` を持ちます。空 / 非空の二状態のセマンティクスは logic 層が提供します（「サインキャンバス、サインしてください」/「サインキャンバス、サイン済み」）。空状態のプレースホルダー文案は言語パック経路（`signature.placeholder`、フォールバック「サインしてください」、share がキーを補完後に自動的に有効化）で取得されます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| pen-color | ペン色（未指定時は canvas のフォールバック定数に従う） | `string` | `''` |
| line-width | 線幅 px | `number` | `3` |
| background-color | 背景色（未指定時はキャンバスは透明） | `string` | `''` |
| disabled | 描画を無効化 | `boolean` | `false` |
| guideline | 補助基準線 | `boolean` | `false` |
| height | キャンバスの高さ px | `number` | `200` |
| eraser | 消しゴムモード（パスを消去） | `boolean` | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| start | 書き始め | `{ x: number, y: number }` |
| signing | 移動中（高頻度） | `{ x: number, y: number }` |
| end | 書き終え（一筆がスナップショットに追加） | `{}` |
| export | `toDataURL` の結果返却（端末差異あり） | `{ url: string, type: string }` |

## メソッド

| メソッド名 | 説明 | 引数 |
| --- | --- | --- |
| toDataURL | キャンバスを dataURL としてエクスポート、結果は `export` イベントで返却 | `(type?: string, quality?: number)` |
| clear | キャンバスをクリア（スナップショットをゼロに + ベースを再描画） | なし |
| undo | 最後の一筆を取り消す（スナップショットを pop + 全量再描画） | なし |
| isEmpty | 筆跡がないか（`boolean` を返却） | なし |

## Slots

スロットはありません（キャンバスがすべてのビューです）。
