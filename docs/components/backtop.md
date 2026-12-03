# BackTop 返回顶部

滚动距离超过阈值后出现的回到顶部按钮（TDesign 同类组件）。

> 端上适配（头注释已登记）：share 的 `resolveScrollTarget` / `getScrollTop` / `backToTop` / `supportsScrollEnd`（document.querySelector / window.scrollTo / matchMedia 直连）整体删除不引（spec 反向断言）。可见性由 `scroll-top` prop（页面 onPageScroll 回写）驱动；回顶页面级走 `my.pageScrollTo({ scrollTop: 0, duration })`，组件内（scroll-view 模式）用自带 scroll-view 接管 slot、setData scroll-top 0。fade 过渡类（Vue transition 语义）端上不引，显隐走 `a:if`。

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">顶部</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visibility-height | 显示阈值（px） | number | `200` |
| duration | 回顶时长（ms） | number | `300` |
| target | 目标选择器（scroll-view 模式登记用） | string | `page` |
| scroll-top | 滚动位置回写（页面 onPageScroll） | number | `0` |
| height | 触发器高度（数值补 px） | number / string | — |
| right | 距右偏移 | number | `20` |
| bottom | 距底偏移 | number | `20` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 按钮点按（回顶动作由使用方执行或组件内 scroll-view 模式自动） | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器内容（缺省渲染内置按钮） |
