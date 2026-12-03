# Notification 通知

全局展示通知提醒消息。本组件为 visible 驱动的**单条通知**（端上不做挂载点
服务），堆叠由外层渲染多个 lh-notification 实现。

> 显隐受控：关闭按钮 / 自动关闭到点（`duration`）只发 `close` 事件，是否真正
> 隐藏由外层决定（与 alert / dialog 同款受控口径）。`duration=0` 不自动关。
> 位置容器 fixed 四角定位（share isTopPosition / isRightPosition 决定贴边方向）。
> 无障碍角色：warning / danger → alert，info / success → status（支付宝朗读
> 支持度以真机实测为准）。

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">系统通知</div>
        <div class="lh-notification__content">这是一条普通的提示消息</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-button type="primary" data-type="info" onClick="open">普通通知</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: '系统通知',
    message: '这是一条普通的提示消息',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否显示（受控） | boolean | `false` |
| type | 语义类型（info / success / warning / danger） | string | `info` |
| title | 标题 | string | — |
| message | 内容文案 | string | — |
| duration | 自动关闭毫秒数（0 不自动关） | number | `4500` |
| position | 弹出位置（top-left / top-right / bottom-left / bottom-right） | string | `top-right` |
| show-close | 是否显示关闭按钮 | boolean | `true` |
| stack | 堆叠队列（非空数组启用多卡模式：同一容器渲染多条卡片，偏移走测量链；close / click 事件 detail 附带 index） | array | `[]` |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClose | 关闭（关闭按钮点按 / 自动关闭到点） | `{ reason }`（closeClick / timeout） |
| onClick | 点击卡片 | — |
