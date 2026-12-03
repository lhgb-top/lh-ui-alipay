# Popover 彈出框

觸發器（預設插槽）+ 氣泡浮層（標題 / 內容）。顯示完全受控。

> 端上適配：定位為 placement 預設 class（純 CSS），無 DOM 測量；
> hover/focus 觸發與延遲為滑鼠語意，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">點我彈出氣泡</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">氣泡標題</div>
      <div class="lh-popover__content" style="font-size: 13px;">這是氣泡內容</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-popover visible="{{visible}}" title="气泡标题" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">点我弹出气泡</lh-button>
  <view>气泡内容（默认插槽）</view>
</lh-popover>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| placement | 位置（top / bottom / left / right 及 -start/-end） | string | `top` |
| trigger | 觸發方式（僅 click 端上有效） | string | `click` |
| title | 標題 | string | — |
| width | 寬度 | number / string | — |
| disabled | 停用 | boolean | `false` |
| arrow | 顯示箭頭 | boolean | `true` |
| popper-class | 彈層自訂類別名 | string | — |
| show-after | 顯示延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| hide-after | 隱藏延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器與氣泡內容（預設插槽內容同時渲染於兩處，title 優先作標題） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 關閉 | — |
