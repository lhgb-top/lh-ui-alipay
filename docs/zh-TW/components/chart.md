# Chart 統計圖

統計圖（bar 柱狀 / line 折線 / pie 圓餅圖 / donut 環圖），圖例可點選切換系列 / 扇區
顯隱，觸摸出 tooltip（TDesign / Ant Design Mini 均提供）。

> 端上適配：幾何 / 刻度 / 命中檢測 / 格式化全部走 share `core/chart` 純函式；
> canvas 繪製層用 `<canvas type="2d">` 消費同一份幾何 path 字串（解析直繪，
> 不依賴 Path2D——支付寶 canvas 2d 上下文對 Path2D 的支援度未實測，R3）；主題
> 顏色經隱藏探針 view 的 computedStyle 解析 `var(--lh-chart-*)` 令牌（失敗回退
> 與令牌同源的色板，探針 API 支援度列 R3 真機驗證項）；`wx.nextTick` →
> `setTimeout(0)`；入場動畫 requestAnimationFrame 由 canvas 節點驅動（不支援時
> 降級 setTimeout 16ms）；--lh-chart-bar-radius 柱體圓角 v1 不繪製（柱體直角）。

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>營收</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>支出</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canvas 2d 畫布（真機渲染）
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">暫無資料</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 圖表型別（bar / line / area / pie / donut） | string | `line` |
| data | 資料（labels 類目標籤 + series 資料序列） | object | `{ series: [] }` |
| height | 畫布高度（px，寬度跟隨容器 100%） | number | `320` |
| animated | 入場動畫（canvas rAF 驅動） | boolean | `true` |
| show-legend | 顯示圖例（可點選切換顯隱） | boolean | `true` |
| show-tooltip | 觸摸 tooltip | boolean | `true` |
| smooth | line / area：折線平滑（單調三次貝塞爾） | boolean | `false` |
| stack | bar / area：堆疊形態 | boolean | `false` |
| inner-radius | pie：內半徑比例（0 實心；donut 預設 0.6 就低） | number | `0` |
| empty-text | 空資料態文案（空字串走語言包 chart.empty） | string | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onSelect | 抬手提交命中資料 | `{ label, seriesName, value, x, y }` |
