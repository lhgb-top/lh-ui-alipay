# Affix 固钉

将页面元素吸附在指定位置（TDesign / Ant Design Mini 的 Sticky 同类组件）。

> 端上双路径（头注释已登记，实测待回填）：仅 `offset-top` 走 **CSS sticky**（`position: sticky; top: Npx` 内联映射，零测量）；`offset-bottom > 0` 或指定 target 进入**精确模式**——ready 期量占位 rect 作基准，滚动输入由使用方回写 `scroll-top` prop（页面 onPageScroll / scroll-view onScroll），喂 share `isAffixFixed` 纯函数。fixed 脱流后等高占位用内联 style（share 无占位 BEM，禁造 class）。
>
> 限制：组件无法监听祖先滚动容器，未绑定 `scroll-top` 时精确路径不生效。

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">吸顶元素</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">吸顶元素</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| offset-top | 距顶偏移（px；仅设置此项走 CSS sticky） | number | `0` |
| offset-bottom | 距底偏移（>0 走精确模式） | number | `0` |
| disabled | 禁用吸附 | boolean | `false` |
| scroll-top | 滚动位置回写（精确模式的滚动输入，由使用方绑定） | number | `0` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 吸附内容 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onFixedChange | 吸附状态变化 | `{ fixed }` |
