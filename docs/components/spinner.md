# Spinner 加载指示

轻量旋转加载指示（loading 服务的内联形态，Vant / TDesign 均提供独立组件）。

> 端上适配：share 的 SVG 描边环降级为 view + border 圆环（三边 currentColor + 左边透明 ≈ 72% 弧），
> 旋转动画复用 share 的 `lh-spinner__circle` 类（`lh-spinner-rotate` 关键帧）；
> share styles 无尺寸修饰类，直径走 `LH_SPINNER_SIZE_PX` 内联样式（mini=12 / small=14 / medium=20 / large=26 / x-large=40）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| size | 尺寸（mini / small / medium / large / x-large，未知值兜底 medium） | string | `medium` |
| color | 颜色（缺省走 currentColor 继承） | string | — |

## Events

组件为纯展示型，无输出事件。
