# Carousel 輪播

橫向輪播：原生 `swiper` 封裝（不手寫手勢），autoplay / interval / circular 對應 +
change 回發統一收口，自繪 dots（bottom 文件流 / overlay 疊加）。頁序數學消費
`@lh-ui/share/lib/core/carousel/logic`。

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    山水第一頁
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以支付寶開發者工具預覽為準</p>

> **平台差異（登記）**：支付寶原生 AXML 無作用域插槽，頁內容由使用方在預設插槽
> **直寫原生 `swiper-item`**（透傳形態），頁數經 `count` 傳入供自繪 dots——
> 與 web 三端「預設插槽多子自動計頁」/ uniapp「items 資料驅動」不同；
> `show-arrow` 為 web 桌面端形態，本端不渲染；swiper 原生事件走駝峰 `onChange`。

## 基礎用法

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 自動輪播與非循環

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 受控（model-value）

回寫事件統一走 `bindChange`（本倉 update:model-value 連字符+冒號事件名無法在
AXML 駝峰繫結的既定口徑）。

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前頁序號（受控；不傳非受控自走） | `number` | — |
| count | 頁數（供自繪 dots；頁內容在預設插槽直寫 swiper-item） | `number` | `0` |
| autoplay | 自動輪播間隔 ms（0 / 不傳 = 不自動） | `number` | `0` |
| loop | 循環回繞（對應 swiper 的 circular） | `boolean` | `true` |
| indicator | 指示器形態 | `"dots" \| "none"` | `'dots'` |
| indicator-position | 指示器位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高度 px | `number` | `200` |
| show-arrow | web 桌面端左右箭頭（本端不渲染，僅保留契約位） | `boolean` | `false` |
| disabled | 停用（灰化並停用自動輪播） | `boolean` | `false` |
| aria-label | 無障礙名稱（未傳取頁碼播報文案） | `string` | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 頁面切換（autoplay / 手指 / 程式化 current 統一收口） | `{ value }` |
| input | 受控頁序回寫（model-value 傳入時隨 change 一併觸發） | `{ value }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default（預設） | 輪播頁內容：直寫原生 `swiper-item`，每項一頁 |

## 無障礙

- 根元素 `aria-role="region"` + `aria-roledescription="carousel"`，可達名稱取
  `aria-label` 或頁碼播報文案；dots 各點 `aria-label="n / total"`
