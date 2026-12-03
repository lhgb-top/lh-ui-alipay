# Chart チャート

統計チャート（bar 棒グラフ / line 折れ線グラフ / pie 円グラフ / donut ドーナツグラフ）。凡例をタップして系列 / 扇区の表示・非表示を切り替え可能、タッチで tooltip を表示します（TDesign / Ant Design Mini にも同等の実装があります）。

> 端末側の適用：ジオメトリ / 目盛り / ヒットテスト / フォーマットはすべて share `core/chart` の純関数を使用します。
> canvas 描画層は `<canvas type="2d">` で同一のジオメトリ path 文字列を消費します（解析して直接描画、
> Path2D には依存しない——支付宝の canvas 2d コンテキストにおける Path2D のサポート度は未検証、R3）。テーマ色は
> 隠しプローブ view の computedStyle で `var(--lh-chart-*)` トークンを解決します（失敗時は
> トークンと同源のカラーパレットにフォールバック、プローブ API のサポート度は R3 の実機検証項目）。`wx.nextTick` →
> `setTimeout(0)`。入場アニメーションの requestAnimationFrame は canvas ノードが駆動します（非対応時は
> setTimeout 16ms にフォールバック）。--lh-chart-bar-radius の棒の角丸は v1 では描画しません（棒は直角）。

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>売上</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>支出</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canvas 2d 画布（実機レンダリング）
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">データなし</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | チャートタイプ（bar / line / area / pie / donut） | string | `line` |
| data | データ（labels は項目ラベル + series はデータ系列） | object | `{ series: [] }` |
| height | キャンバスの高さ（px、幅はコンテナに追従して 100%） | number | `320` |
| animated | 入場アニメーション（canvas rAF 駆動） | boolean | `true` |
| show-legend | 凡例を表示（タップで表示・非表示を切り替え） | boolean | `true` |
| show-tooltip | タッチ tooltip | boolean | `true` |
| smooth | line / area：折れ線を滑らかに（単調三次ベジェ） | boolean | `false` |
| stack | bar / area：積み上げ形態 | boolean | `false` |
| inner-radius | pie：内側の半径の割合（0 で塗りつぶし、donut のデフォルトは 0.6 で低い方を採用） | number | `0` |
| empty-text | 空データ時のテキスト（空文字の場合は言語パッケージ chart.empty） | string | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onSelect | タップ終了時にヒットしたデータを送出 | `{ label, seriesName, value, x, y }` |
