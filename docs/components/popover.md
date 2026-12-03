# Popover 气泡卡片

触发器（默认插槽）+ 气泡浮层（标题 / 内容）。显示完全受控。

> 端上适配：定位为 placement 预设 class（纯 CSS），无 DOM 测量；
> hover/focus 触发与延迟为鼠标语义，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">点我弹出气泡</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">气泡标题</div>
      <div class="lh-popover__content" style="font-size: 13px;">这是气泡内容</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-popover visible="{{visible}}" title="气泡标题" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">点我弹出气泡</lh-button>
  <view>气泡内容（默认插槽）</view>
</lh-popover>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| placement | 位置（top / bottom / left / right 及 -start/-end） | string | `top` |
| trigger | 触发方式（仅 click 端上有效） | string | `click` |
| title | 标题 | string | — |
| width | 宽度 | number / string | — |
| disabled | 禁用 | boolean | `false` |
| arrow | 显示箭头 | boolean | `true` |
| popper-class | 弹层自定义类 | string | — |
| show-after | 显示延迟 ms（端上简化为立即生效，契约保留） | number | — |
| hide-after | 隐藏延迟 ms（端上简化为立即生效，契约保留） | number | — |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器与气泡内容（默认插槽内容同时渲染于两处，title 优先作标题） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 关闭 | — |
