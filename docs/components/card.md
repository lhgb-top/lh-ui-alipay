# Card 卡片

信息聚合的卡片容器，支持标题、加载骨架与点击态。

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">山水小记</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">寄蜉蝣于天地，渺沧海之一粟。</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-card title="山水小记">
  <text>寄蜉蝣于天地，渺沧海之一粟。</text>
</lh-card>
```

## 可点击与 footer 插槽

```xml
<lh-card title="可点击卡片" clickable onClick="onCardTap">
  <text>点按整卡触发 click 事件。</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer 插槽</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## 加载态

`loading` 时内容区以三行骨架占位（share 样式源的流光扫过动画）：

```xml
<lh-card title="加载中" loading></lh-card>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 卡片标题（可用 extra 具名插槽拼接标题行右侧内容） | string | — |
| shadow | 阴影显示时机（always / hover / never；小程序无 hover，hover 档渲染为 always） | string | `always` |
| clickable | 整卡可点击（点击时发出 click） | boolean | `false` |
| loading | 加载态：内容区以骨架占位 | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 卡片内容 |
| extra | 标题行右侧内容（需配合 title 使用） |
| footer | 卡片底部操作区 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 整卡点击（仅 clickable 时触发） | — |
