# VirtualList 虛擬列表

大資料量的定高虛擬列表：只渲染可視區間 + 過掃描列數的項。scrollTop 由
scroll-view 的 onScroll 事件 detail 取值，餵 share 共享核心 computeRange
（端上無 DOM scroll 監聽）。

> 定高模式（預設）：`item-height` 是唯一項高來源。
> 動態高度模式（`estimated-item-height > 0` 開啟）：首屏按估算高度渲染，
> 項高由 SelectorQuery 非同步測量回填（share buildVirtualItems /
> patchMeasuredSize / findVirtualRange）。
> items 為資料驅動陣列（label 欄位渲染文案）：端上無 vue 的作用域插槽 / #default
> 渲染函式；自訂項內容可監聽 `item-tap` 承接或以 lh-virtual-list 類別名覆蓋樣式
> （addGlobalClass 開啟）。
> 定位方案：scroll-view 定高容器內放 phantom 佔位（撐總高製造捲軸），window
> 以 translateY 平移，項絕對定位（top = 相對偏移）。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">列表項 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表項 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表項 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表項 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `列表项 ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## 動態高度

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

項高不一時，傳 `estimated-item-height`（>0）進入動態高度模式：首屏按估算
高度渲染，隨後由 SelectorQuery 測量真實項高回填；`item-height` 同模式作
未被測量項的兜底。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 資料項（label 渲染文案，key 缺省回退 index） | array | `[]` |
| item-height | 單項高度 px（定高模式唯一項高來源；動態模式兜底） | number | `40` |
| estimated-item-height | 估算項高 px（>0 開啟動態高度模式，首屏按估算渲染後測量回填） | number | `0` |
| height | 視區高度（數字 px 或 'NNpx' 字串） | string / number | `300` |
| overscan | 過掃描列數 | number | `2` |
| key-field | key 欄位名 | string | `key` |
| label-field | label 欄位名 | string | `label` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onScroll | 捲動 | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | 列表項點選 | `{ index, item }` |
