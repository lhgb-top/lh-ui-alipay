# Collapse 折叠面板

将内容区域折叠/展开的平台常用组件（Ant Design Mini / Vant / TDesign 均提供）。

> 端上适配：share 的 Collapse + CollapseItem 双组件（provide/inject）改为 **items 数据驱动**
> 单组件（同 lh-tabs 先例）；受控（`active-names` 由外层持有点按只发 change）/非受控双模式。
> 展开动画复用 share 的 `grid-template-rows 0fr/1fr`（`--active` 类驱动，无 JS 测高）；
> Item 内容仅支持 `content` 纯文本。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第一项</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">这是第一项的折叠内容。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第二项（收起态）</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: '第一项', content: '这是折叠内容。' },
      { name: '2', title: '第二项', content: '点按展开。' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| active-names | 展开项（数组或单值；传入即受控，否则组件自持） | string / string[] | — |
| items | 面板项（name / title / content / disabled） | array | `[]` |
| accordion | 手风琴模式（同时只展开一项） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 展开状态变化 | `{ activeKeys, name, expanded }` |
