# Space 間距

元件間保持一致的間距，預設檔位對應 spacing 令牌，也支援像素值。

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">甲</button>
    <button class="lh-button lh-button--default lh-button--small">乙</button>
    <button class="lh-button lh-button--default lh-button--small">丙</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">垂直 large</button>
    <button class="lh-button lh-button--default lh-button--small">垂直 large</button>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-space size="small">
  <lh-button size="small">按钮一</lh-button>
  <lh-button size="small">按钮二</lh-button>
</lh-space>
```

## 垂直與自訂間距

```xml
<lh-space direction="vertical" size="large">
  <lh-button>第一项</lh-button>
  <lh-button>第二项</lh-button>
</lh-space>

<!-- 像素數字 / [水平, 垂直] 陣列（AXML 字面量直傳，無需 data） -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| direction | 排列方向（horizontal / vertical） | string | `horizontal` |
| size | 間距：`small` / `medium` / `large` / 像素數字 / [水平, 垂直] | string / number / number[] | `medium` |
| wrap | 是否換行（僅水平方向） | boolean | `true` |
| alignment | 對齊（start / center / end / baseline） | string | `start` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 間距容器子項 |
