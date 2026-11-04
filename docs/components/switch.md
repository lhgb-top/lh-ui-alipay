# Switch 开关

自绘视图形态（内置 `<switch>` 样式难以跨端统一，故自绘与各端视觉一致）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## 带文案 / 状态

```xml
<lh-switch active-text="开" inactive-text="关"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| checked | 选中态（受控） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| loading | 加载中（禁点击，展示旋转图标） | boolean | `false` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全局配置或 `medium` |
| active-text | 开启文案 | string | — |
| inactive-text | 关闭文案 | string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 切换 | `{ checked }` |
