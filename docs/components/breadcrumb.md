# Breadcrumb 面包屑

显示当前页面的路径，快速返回之前的任意页面。项数据走 `items` prop（数据驱动，
替代插槽子组件）。

> 链接跳转为事件驱动：点击带 `to` 的非末项发 `item-click { index, item, to }`，
> 由使用方自行执行 `my.navigateTo`（组件不耦合导航 API）。
> 省略号点按后展开全部（内部状态 expanded，展开后 maxItems 失效）。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">首页</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">活动管理</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">活动详情</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: '首页', to: '/pages/index/index' },
      { label: '活动管理', to: '/pages/index/index' },
      { label: '活动详情' },
    ],
  },
  onItemClick(e) {
    // 仅带 to 的非末项响应（末项为当前位置）
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## 折叠

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

折叠规则：首项 + 省略号 + 末尾 `maxItems - 1` 项；小于 2 表示不折叠。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 面包屑项数据（label / to） | array | `[]` |
| separator | 分隔符字符 | string | `/` |
| max-items | 最大可见项数（小于 2 不折叠） | number | `0` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onItemClick | 点击带 to 的非末项 | `{ index, item, to }` |
