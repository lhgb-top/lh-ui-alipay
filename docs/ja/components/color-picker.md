# ColorPicker カラーピッカー

トリガー + パネル（彩度ボード / 色相 / 透明度スライダー / プリセット色 / hex-rgb 入力）からなるカラーピッカーです
（Ant Design Mini / TDesign にも同等の実装があります）。

> 端末側の適用：パネルはコンポーネントツリー内のインライン fixed style で配置（root-portal なし）+ SelectorQuery
> による計測 + share popper の純粋な計算（AGENTS 五.8 の浮層口径）。計測失敗時はパネルを閉じます。ドラッグは
> touch の 3 イベント + 計測キャッシュの換算（wxapp / uniapp MP ブランチと同構）。彩度ボードの背景は現在の
> 色相の hsl 単色です（二重グラデーションは share styles に該当ルールがなく、端末側で勝手にスタイルを補完せず、
> share 側で一括して補すことを残します）。キーボードによる微調整は組み込みません（MP にキーボードイベントなし）。wxapp の update:model-value イベントは端末側では
> change が担います（ハイフン + コロンは AXML でバインドできないため）。

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の色（hex / rgb 文字列、空文字は未選択） | string | `''` |
| format | 出力フォーマット（hex / rgb） | string | `hex` |
| show-alpha | 透明度スライダー | boolean | `false` |
| predefine | プリセットのカラーパレット（hex / rgb 文字列の配列） | array | `[]` |
| size | サイズ | string | `medium` |
| disabled | 無効化 | boolean | `false` |
| clearable | クリア可能 | boolean | `false` |
| placeholder | プレースホルダー | string | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 色の変化（ドラッグでリアルタイム / 入力は 2 ステップ / 色見本の直接選択） | `{ value }` |
| onClear | クリア | `{}` |
| onVisibleChange | パネルの表示・非表示 | `{ visible }` |
