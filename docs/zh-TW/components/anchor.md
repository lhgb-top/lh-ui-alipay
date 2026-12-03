# Anchor 錨點

捲動容器內的導覽連結，高亮當前區塊並支援點選跳轉（TDesign Indexes / Anchors 同類）。

> 端上適配（頭註解已登記，實測待回填）：偏移由 `my.createSelectorQuery()`（頁面作用域）批次按 `#id` 量錨點 rect + 容器 rect → `computeAnchorOffsets` 純計算；測量失敗記 Infinity（命中比較恆假）。`currentTop` 取 `scroll-top` prop（頁面 onPageScroll 回寫）。點選跳轉頁面級走 `my.pageScrollTo({ selector: '#<id>', duration })`；scroll-view 內無法寫祖先 scroll-top，只發 `select` 事件（帶目標 scrollTop）由使用方綁回。

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">第一節</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第二節</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第三節</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← 當前高亮由 scroll-top 與錨點偏移計算</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '第一节' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 錨點項（id / title / children?；children 表示層級，渲染時扁平化 + level 縮排） | array | `[]` |
| direction | 方向（vertical / horizontal） | string | `vertical` |
| scroll-top | 捲動位置回寫（頁面 onPageScroll） | number | `0` |
| active-id | 當前高亮錨點（受控；未傳由偏移計算） | string | `''` |
| container | 容器選擇器（scroll-view 模式） | string | `''` |
| duration | 跳轉時長（ms） | number | `300` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onSelect | 錨點點按 | `{ id, index, scrollTop }`（scrollTop 為目標位置，scroll-view 模式由使用方綁回） |
