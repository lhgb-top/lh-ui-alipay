# Tooltip 提示

輕量文字氣泡，內容走 `content` prop。顯示完全受控。

> 端上適配：定位為 placement 預設 class（純 CSS）；hover 觸發與
> showDelay/hideDelay 為滑鼠語義，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">點我顯示提示</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">這是一段文字提示</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-tooltip visible="{{visible}}" content="这是一段文字提示" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">点我显示提示</lh-button>
</lh-tooltip>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| content | 文字內容 | string | — |
| placement | 位置（top / bottom / left / right 及 -start/-end） | string | `top` |
| trigger | 觸發方式（僅 click 端上有效） | string | `click` |
| effect | 主題（dark / light） | string | `dark` |
| max-width | 最大寬度 | number / string | — |
| show-delay | 顯示延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| hide-delay | 隱藏延遲 ms（端上簡化為立即生效，契約保留） | number | — |
| disabled | 停用 | boolean | `false` |
| z-index | 層級（未設定走全域設定） | number | 全域設定 |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器（內容走 content prop） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onVisibleChange | 顯隱變化 | `{ visible }` |
| onClose | 關閉 | — |
