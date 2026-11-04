# Space 间距

组件间保持一致的间距，预设档位映射 spacing 令牌，也支持像素值。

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
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-space size="small">
  <lh-button size="small">按钮一</lh-button>
  <lh-button size="small">按钮二</lh-button>
</lh-space>
```

## 垂直与自定义间距

```xml
<lh-space direction="vertical" size="large">
  <lh-button>第一项</lh-button>
  <lh-button>第二项</lh-button>
</lh-space>

<!-- 像素数字 / [水平, 垂直] 数组（AXML 字面量直传，无需 data） -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| direction | 排列方向（horizontal / vertical） | string | `horizontal` |
| size | 间距：`small` / `medium` / `large` / 像素数字 / [水平, 垂直] | string / number / number[] | `medium` |
| wrap | 是否换行（仅水平方向） | boolean | `true` |
| alignment | 对齐（start / center / end / baseline） | string | `start` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 间距容器子项 |
