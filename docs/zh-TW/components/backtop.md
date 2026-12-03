# BackTop 返回頂部

捲動距離超過閾值後出現的回到頂部按鈕（TDesign 同類元件）。

> 端上適配（頭註解已登記）：share 的 `resolveScrollTarget` / `getScrollTop` / `backToTop` / `supportsScrollEnd`（document.querySelector / window.scrollTo / matchMedia 直連）整體刪除不引（spec 反向斷言）。可見性由 `scroll-top` prop（頁面 onPageScroll 回寫）驅動；回頂頁面級走 `my.pageScrollTo({ scrollTop: 0, duration })`，元件內（scroll-view 模式）用自帶 scroll-view 接管 slot、setData scroll-top 0。fade 過渡類別（Vue transition 語意）端上不引，顯隱走 `a:if`。

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">頂部</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visibility-height | 顯示閾值（px） | number | `200` |
| duration | 回頂時長（ms） | number | `300` |
| target | 目標選擇器（scroll-view 模式登記用） | string | `page` |
| scroll-top | 捲動位置回寫（頁面 onPageScroll） | number | `0` |
| height | 觸發器高度（數值補 px） | number / string | — |
| right | 距右偏移 | number | `20` |
| bottom | 距底偏移 | number | `20` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 按鈕點選（回頂動作由使用方執行或元件內 scroll-view 模式自動） | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器內容（缺省渲染內建按鈕） |
