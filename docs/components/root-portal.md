# RootPortal 弹层承载

弹层承载基建：把弹层内容固定到视口层级，解决弹层被父级 z-index 压盖的问题
（对齐 uniapp / wxapp 的 lh-root-portal）。

> 端上适配：支付宝小程序**无原生 root-portal 标签**（wxapp 基础库 ≥ 2.25.2 走原生
> `<root-portal>` 脱离页面树）：本端恒为**页内 fixed view 兜底形态**，不脱离页面
> 节点树，层级靠 z-index 模块分配（自 2000 递增，z-index prop 未传时自动分配）；
> 被父级 overflow 截断的场景端上无解，使用方需保证祖先链无 overflow 裁剪。
> 容器固定 pointer-events: none 让点击穿透到页面；各弹层在自身节点恢复
> pointer-events: auto。容器样式全量走 logic 层内联 style（share 无 root-portal
> 样式源，结构性元素不自造 class），本组件无 acss 产物。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">宿主内容</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">经承载的悬浮元素</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    悬浮内容
  </view>
</lh-root-portal>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| z-index | 层级（0 / 未传由 overlay 模块自 2000 递增分配） | number | `0` |
