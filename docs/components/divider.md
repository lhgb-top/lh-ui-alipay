# Divider 分割线

区隔内容的分割线，支持水平 / 垂直与带文案形态。

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">章节一</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">章节二</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## 带文案

> 端内差异：vue3 / uniapp 端用默认插槽承载文案；小程序无法探测插槽是否有内容，
> 端内等价 prop 为 `text`，插槽内容会拼接展示在文案之后。

```xml
<lh-divider text="章节一"></lh-divider>
<lh-divider text="靠左" label-position="left"></lh-divider>
<lh-divider text="点线" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| dashed | 虚线 | boolean | `false` |
| text | 文案（端内等价形态，见上方差异说明） | string | — |
| label-position | 文案对齐（left / center / right） | string | `center` |
| border-style | 边框样式（dashed / dotted），优先于 dashed | string | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 追加在 text 文案之后的内容（见上方端内差异说明） |
