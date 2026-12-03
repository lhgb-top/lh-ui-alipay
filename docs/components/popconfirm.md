# Popconfirm 气泡确认框

轻量确认交互，避免 dialog 打断操作流。操作按钮复用 lh-button（share styles 只管 `__actions` 布局）。

> 端上适配：定位为 placement 预设 class（纯 CSS）；hover 触发与延迟忽略。

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">删除</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">确定删除这条记录吗？</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">再想想</button>
        <button class="lh-button lh-button--primary lh-button--small">删除</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="确定删除这条记录吗？"
  confirm-text="删除"
  cancel-text="再想想"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">删除</lh-button>
</lh-popconfirm>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| type | 语气类型（warning / info / danger / success） | string | `warning` |
| title | 标题 | string | — |
| confirm-text | 确认按钮文案（未设置走 locale） | string | locale |
| cancel-text | 取消按钮文案（未设置走 locale） | string | locale |
| confirm-button-type | 确认按钮类型（primary / default …） | string | `primary` |
| placement | 位置 | string | `top` |
| trigger | 触发方式（仅 click 端上有效） | string | `click` |
| disabled | 禁用 | boolean | `false` |
| show-icon | 显示语气图标 | boolean | `true` |
| popper-class | 浮层自定义 class | string | `''` |
| show-after | 显示延迟 ms（端上简化为立即生效，契约保留） | number | — |
| hide-after | 隐藏延迟 ms（端上简化为立即生效，契约保留） | number | — |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onConfirm | 确认 | — |
| onCancel | 取消 | — |
| onVisibleChange | 显隐变化 | `{ visible }` |
| onClose | 关闭 | `{ reason }` |
