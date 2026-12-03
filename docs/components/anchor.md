# Anchor 锚点

滚动容器内的导航链接，高亮当前区块并支持点击跳转（TDesign Indexes / Anchors 同类）。

> 端上适配（头注释已登记，实测待回填）：偏移由 `my.createSelectorQuery()`（页面作用域）批量按 `#id` 量锚点 rect + 容器 rect → `computeAnchorOffsets` 纯计算；测量失败记 Infinity（命中比较恒假）。`currentTop` 取 `scroll-top` prop（页面 onPageScroll 回写）。点击跳转页面级走 `my.pageScrollTo({ selector: '#<id>', duration })`；scroll-view 内无法写祖先 scroll-top，只发 `select` 事件（带目标 scrollTop）由使用方绑回。

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">第一节</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第二节</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第三节</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← 当前高亮由 scroll-top 与锚点偏移计算</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '第一节' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 锚点项（id / title / children?；children 表示层级，渲染时扁平化 + level 缩进） | array | `[]` |
| direction | 方向（vertical / horizontal） | string | `vertical` |
| scroll-top | 滚动位置回写（页面 onPageScroll） | number | `0` |
| active-id | 当前高亮锚点（受控；未传由偏移计算） | string | `''` |
| container | 容器选择器（scroll-view 模式） | string | `''` |
| duration | 跳转时长（ms） | number | `300` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onSelect | 锚点点按 | `{ id, index, scrollTop }`（scrollTop 为目标位置，scroll-view 模式由使用方绑回） |
