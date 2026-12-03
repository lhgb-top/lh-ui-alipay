# Tooltip 文字提示

轻量文字气泡，内容走 `content` prop。显示完全受控。

> 端上适配：定位为 placement 预设 class（纯 CSS）；hover 触发与
> showDelay/hideDelay 为鼠标语义，端上忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">点我显示提示</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">这是一段文字提示</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tooltip visible="{{visible}}" content="这是一段文字提示" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">点我显示提示</lh-button>
</lh-tooltip>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| content | 文本内容 | string | — |
| placement | 位置（top / bottom / left / right 及 -start/-end） | string | `top` |
| trigger | 触发方式（仅 click 端上有效） | string | `click` |
| effect | 主题（dark / light） | string | `dark` |
| max-width | 最大宽度 | number / string | — |
| show-delay | 显示延迟 ms（端上简化为立即生效，契约保留） | number | — |
| hide-delay | 隐藏延迟 ms（端上简化为立即生效，契约保留） | number | — |
| disabled | 禁用 | boolean | `false` |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器（内容走 content prop） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 关闭 | — |
