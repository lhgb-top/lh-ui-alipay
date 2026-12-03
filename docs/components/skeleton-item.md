# SkeletonItem 骨架占位块

单视图骨架占位块（text / rect / circle 变体），供按需拼装骨架场景独立使用；
成套骨架（行 + 头像）请用 lh-skeleton。

> 端上适配：样式复用 share styles/skeleton（acss 由 build-styles 按 skeleton
> 别名生成，与 lh-skeleton 同源）。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| variant | 占位块形状（text / rect / circle） | string | `text` |
| animated | 是否开启动画（shimmer） | boolean | `true` |
