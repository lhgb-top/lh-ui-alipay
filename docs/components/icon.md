# Icon 图标

小程序不支持 `<svg>`，图标走 **iconfont 字体**（base64 内嵌，自足无字体文件依赖）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 使用前需在 `app.acss` 引入 `@lh-ui/alipay/dist/icon/iconfont.acss`（见安装文档）。

## 尺寸

`size` 为数值时按 px 渲染（`fontSize`）：

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 颜色

颜色走内联 `style`（ACSS 无 currentColor 继承语义，不能靠 class 传色）：

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 图标名（share 的 `LH_ICON_SVGS_CONST` 清单） | string | — |
| size | 尺寸（数值 px） | number / string | 继承字号 |
| color | 颜色（CSS color 值） | string | 继承颜色 |

## 说明

图标源在 `@lh-ui/share` 的 `src/core/icon/svgs.ts`，由本仓 `build:iconfont`
编译为 base64 ttf；新增图标请改 share，再重跑构建。
