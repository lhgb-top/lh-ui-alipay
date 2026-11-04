# Tag 标签

用于标记和选择的标签。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">标签</span>
    <span class="lh-tag lh-tag--success">成功</span>
    <span class="lh-tag lh-tag--warning">警告</span>
    <span class="lh-tag lh-tag--danger">危险</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">圆角</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">描边</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tag type="primary">标签</lh-tag>
<lh-tag type="success">成功</lh-tag>
<lh-tag type="warning">警告</lh-tag>
<lh-tag type="danger">危险</lh-tag>
```

## 可关闭

```xml
<lh-tag closable type="primary" onClose="onClose">可关闭</lh-tag>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 类型（default / primary / success / warning / danger / info） | string | `default` |
| size | 尺寸 | string | 全局配置或 `medium` |
| closable | 可关闭 | boolean | `false` |
| disabled | 禁用（不触发 close） | boolean | `false` |
| round | 圆角 | boolean | `false` |
| hit | 描边形态 | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标签文案 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClose | 关闭按钮点击 | — |
