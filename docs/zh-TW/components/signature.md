# Signature 簽名

簽名畫布：`<canvas type="2d">` 承載 share core/signature 的純繪製
（touch → `toSignaturePoint` 歸一 → `drawSmoothSegment` 增量平滑，
收筆 `drawStroke` 補尾，undo 走快照 + `redrawSnapshot` 全量重繪）。
支援自訂筆色 / 線寬 / 背景色 / 輔助線 / 橡皮擦，空態佔位與
aria 語義齊備。

> **平台差異（登記）**：小程式模板不支援 DOM 畫布（share 面向 web 端的
> pointer 事件鏈路不可用），本端用 canvas 2d 消費同一份純函式；canvas
> 取上下文鏈路對齊本倉 lh-chart / lh-circle-progress / lh-qrcode
> （`SelectorQuery.fields({ node: true })` + DPR 物理像素對齊）。
> **落點非同步測量**：`onTouchStart` 經 `.fields({ rect: true })` 量畫布
> page 座標，測量完成前的 move 幀按兵不動（頁面捲動後快取失效，落點
> 重測）。**canvas 取色限制**：`strokeStyle` 不解析 `var(--lh-*)`，
> 未顯式傳 `pen-color` 時走與亮色令牌同源的兜底常數（暗色模式下 canvas
> 筆色不隨 `.dark` 切換，需暗色筆請顯式傳 `pen-color`）。**匯出差異**：
> web 端 `toDataURL` 同步傳回 dataURL，小程式端 `Canvas.toDataURL`
> 由端能力實作（傳回值形態以開發者工具實測為準 R3），元件層
> 「字串直傳 / Promise then」雙路徑相容，統一經 `export` 事件回傳
> url。**橡皮擦降級**：`eraser` 經元件層 `globalCompositeOperation =
> 'destination-out'` 擦除實作；share 快照只攜帶 points 不含筆跡模式，
> undo 重繪時按**當前 eraser** 統一合成模式，歷史橡皮擦筆跡會被重繪
> 為普通墨色（需精確擦除語義請 `clear()` 後重簽）。

## 基礎用法

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

落筆觸發 `start`（`detail: { x, y }` 為畫布座標），移動中觸發
`signing`（同 detail），收筆觸發 `end`。

## 方法

經 `selectComponent` 呼叫元件方法：

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // 復原最後一筆
  },
  onClear() {
    this.selectComponent('#signature').clear() // 清空畫布
  },
  onExport() {
    // type 預設 'image/png'；quality 為 0-1 壓縮品質（jpeg 有效）
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

`toDataURL` 的結果經 `export` 事件回傳（端差異登記見上方提示）：

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` 用於查詢當前是否無筆跡（快照口徑 + `isCanvasBlank`
像素級兜底）。

## 輔助線與背景色

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

輔助線為位於畫布偏下 2/3 處的水平虛線；背景色整塊填充畫布
（同時作為空態判定的底色）。

## 停用與橡皮擦

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

停用態根類疊加 `--disabled`（`pointer-events: none` + 灰化），
落筆無任何事件；橡皮擦態疊加 `--eraser` 並以擦除合成模式繪製。

## 無障礙

根節點 `aria-role="img"` + `aria-label`；空 / 非空兩態語義由 logic 層
提供（「簽名畫布，請簽名」/「簽名畫布，已簽內容」），空態佔位文案
走語言包通路（`signature.placeholder`，兜底「請簽名」，share 補鍵後
自動生效）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| pen-color | 筆色（未傳走 canvas 兜底常數） | `string` | `''` |
| line-width | 線寬 px | `number` | `3` |
| background-color | 背景色（未傳畫布透明） | `string` | `''` |
| disabled | 停用繪製 | `boolean` | `false` |
| guideline | 輔助基準線 | `boolean` | `false` |
| height | 畫布高度 px | `number` | `200` |
| eraser | 橡皮擦模式（擦除路徑） | `boolean` | `false` |

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| start | 落筆 | `{ x: number, y: number }` |
| signing | 移動中（高頻） | `{ x: number, y: number }` |
| end | 收筆（一筆入快照） | `{}` |
| export | `toDataURL` 結果回傳（端差異） | `{ url: string, type: string }` |

## 方法

| 方法名 | 說明 | 參數 |
| --- | --- | --- |
| toDataURL | 匯出畫布為 dataURL，結果經 `export` 事件回傳 | `(type?: string, quality?: number)` |
| clear | 清空畫布（快照清零 + 基底重繪） | 無 |
| undo | 復原最後一筆（快照出棧 + 全量重繪） | 無 |
| isEmpty | 是否無筆跡（傳回 `boolean`） | 無 |

## Slots

無插槽（畫布即全部視圖）。
