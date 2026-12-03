# Card 卡片

資訊聚合的卡片容器，支援標題、載入骨架與點選態。

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">山水小記</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">寄蜉蝣於天地，渺滄海之一粟。</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-card title="山水小记">
  <text>寄蜉蝣于天地，渺沧海之一粟。</text>
</lh-card>
```

## 可點選與 footer 插槽

```xml
<lh-card title="可点击卡片" clickable onClick="onCardTap">
  <text>点按整卡触发 click 事件。</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer 插槽</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## 載入態

`loading` 時內容區以三行骨架佔位（share 樣式源的流光掃過動畫）：

```xml
<lh-card title="加载中" loading></lh-card>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 卡片標題（可用 extra 具名插槽拼接標題行右側內容） | string | — |
| shadow | 陰影顯示時機（always / hover / never；小程式無 hover，hover 檔位渲染為 always） | string | `always` |
| clickable | 整卡可點選（點選時發出 click） | boolean | `false` |
| loading | 載入態：內容區以骨架佔位 | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 卡片內容 |
| extra | 標題行右側內容（需配合 title 使用） |
| footer | 卡片底部操作區 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 整卡點選（僅 clickable 時觸發） | — |
