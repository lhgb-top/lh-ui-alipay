# Timeline 时间线

可视化地呈现时间流信息。节点数据走 `items` prop（数据驱动，替代插槽子组件），
连接线与圆点由 share 样式绘制；纯展示组件，无事件。

> 自定义节点点（dot 插槽）端上不交付，统一为 share 样式的圆点。
> 节点语义类型：primary / success / warning / danger；hollow 为空心节点。

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">提交申请</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">审核驳回：材料缺失</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">等待重新提交</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: '提交申请', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: '审核通过', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: '审核驳回：材料缺失', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: '等待重新提交', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 节点数据（timestamp / content / type / hollow） | array | `[]` |
| mode | 布局模式（left 左侧 / alternate 左右交替） | string | `left` |

## Events

无（纯展示组件）。
