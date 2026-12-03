# Skeleton 骨架屏

内容占位：`loading` 为 true 时渲染头像占位 + 文本行（shimmer 动画），否则渲染默认插槽的真实内容。

> 端上差异：骨架项不是独立子组件，行直接以修饰类 + 内联宽度渲染在容器模板内
> （减少自定义组件嵌套层级）；`#item` 具名插槽（按行号定制）端上不支持，
> 固定渲染文本行序列，末行自动缩短为 60%。

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-skeleton></lh-skeleton>
```

## 头像与行数

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` 渲染圆形占位（纯 CSS 元素），`rows` 控制文本行数，末行自动缩短。

## 骨架 ⇄ 真实内容

```xml
<lh-button size="small" onClick="onToggle">切换 loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>真实内容，loading 为 false 时渲染。</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 是否展示骨架（false 渲染默认插槽） | boolean | `true` |
| rows | 文本行数（末行自动缩短） | number | `3` |
| avatar | 是否展示头像占位 | boolean | `false` |
| animated | 是否开启动画（shimmer） | boolean | `true` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | `loading` 为 false 时渲染的真实内容 |

## Events

组件为纯展示型，无输出事件。
