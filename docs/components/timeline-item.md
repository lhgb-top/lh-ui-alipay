# TimelineItem 时间线节点

独立的时间线节点（圆点 + 时间戳 + 内容），与 lh-timeline 数据驱动容器配合或独立拼装。

> 端上适配：wxapp 的位置参数（side / isLast / mode）由容器经 parent relations
> 下发；支付宝端容器为 items 数据驱动单组件（无 relations 注册面），本组件改为
> **独立声明式 props**。连接线与圆点由 share 样式绘制（伪元素 + 类名）。

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">创建订单</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">支付成功</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">订单关闭</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">支付成功</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">订单关闭</lh-timeline-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| timestamp | 时间戳文案 | string | `''` |
| type | 节点语义类型（primary / success / warning / danger；空 = 默认主色） | string | — |
| hollow | 空心节点 | boolean | `false` |
| side | 节点侧别（left / right；alternate 模式由使用方计算） | string | `left` |
| mode | 容器模式（left / alternate；登记契约，类名经 side 表达） | string | `left` |
| is-last | 末项（连接线由 --last 类隐藏） | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 节点内容 |
| dot | 自定义节点点 |
