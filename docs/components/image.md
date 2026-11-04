# Image 图片

图片容器：裁切模式、懒加载、失败占位与原生预览。

> 端内差异：预览走 `my.previewImage` 原生 API（plus 端的自绘缩放 Viewer 依赖
> teleport + document，小程序不可用，不交付）；裁切走 `<image mode>`。

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image lh-image--error" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">alt 占位</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="山水"
  fit="cover"
></lh-image>
```

```css
/* demo-img：组件尺寸由使用方给定 */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## 点击预览与懒加载

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="山水"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="山水" lazy></lh-image>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| src | 图片地址 | string | — |
| alt | 替代文本（无障碍名称 + 加载失败占位文案） | string | — |
| fit | 裁切模式（contain / cover / fill / none / scale-down） | string | `cover` |
| preview | 是否可点击预览（my.previewImage） | boolean | `false` |
| preview-src-list | 预览图列表（未传时退化为 [src]） | string[] | `[]` |
| lazy | 懒加载（`<image>` 原生 lazy-load） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onError | 图片加载失败（组件已切换到 alt 占位） | — |
| onClick | 图片点击 | — |
