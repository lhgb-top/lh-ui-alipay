# Breadcrumb 麵包屑

顯示當前頁面的路徑，快速返回之前的任意頁面。項資料走 `items` prop（資料驅動，
替代插槽子元件）。

> 連結跳轉為事件驅動：點選帶 `to` 的非末項發 `item-click { index, item, to }`，
> 由使用方自行執行 `my.navigateTo`（元件不耦合導覽 API）。
> 省略號點選後展開全部（內部狀態 expanded，展開後 maxItems 失效）。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">首頁</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">活動管理</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">活動詳情</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: '首页', to: '/pages/index/index' },
      { label: '活动管理', to: '/pages/index/index' },
      { label: '活动详情' },
    ],
  },
  onItemClick(e) {
    // 僅帶 to 的非末項響應（末項為當前位置）
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## 摺疊

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

摺疊規則：首項 + 省略號 + 結尾 `maxItems - 1` 項；小於 2 表示不摺疊。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 麵包屑項資料（label / to） | array | `[]` |
| separator | 分隔符字元 | string | `/` |
| max-items | 最大可見項數（小於 2 不摺疊） | number | `0` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onItemClick | 點選帶 to 的非末項 | `{ index, item, to }` |
