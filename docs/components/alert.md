# Alert 警告提示

用于页面中展示重要的提示信息。语义图标以 iconfont 字形渲染（小程序不支持 svg）。

> `visible` 为受控属性：点关闭按钮只发 `close` 事件，是否隐藏由外层决定（与 dialog 同款受控语义）。

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">信息提示的标题</div>
      <div class="lh-alert__description">这是描述文案</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">朴素样式</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">可关闭</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-alert type="success" title="成功提示" description="描述文案" show-icon></lh-alert>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `true` |
| type | 语义类型（info / success / warning / danger） | string | `info` |
| title | 标题 | string | — |
| description | 副文案（也可用默认插槽） | string | — |
| closable | 是否可关闭 | boolean | `false` |
| show-icon | 是否显示语义图标 | boolean | `false` |
| plain | 是否浅色朴素样式 | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 副文案（与 description prop 二选一） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClose | 关闭按钮点按 | — |
