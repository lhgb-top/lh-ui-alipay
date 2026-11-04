# Badge 徽标

出现在内容右上角的徽标：数字、圆点或文案。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">消息</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">封顶</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">圆点</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-badge value="12"><lh-button size="small">消息</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">封顶</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">圆点</lh-button></lh-badge>
<lh-badge content="新"><lh-button size="small">文案</lh-button></lh-badge>
```

## 语义色与隐藏

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

数值为 0 时默认隐藏，`show-zero` 放行；`hidden` 无条件隐藏。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 语义色（default / primary / success / warning / danger / info） | string | `danger` |
| value | 角标值（数字超 max 显示 `max+`；字符串原样） | string / number | `''` |
| size | 尺寸（small / large；空串为默认） | string | — |
| max | 数字封顶值 | number | `99` |
| is-dot | 圆点形态 | boolean | `false` |
| hidden | 隐藏角标 | boolean | `false` |
| show-zero | 数值为 0 时是否展示 | boolean | `false` |
| content | 自定义文案（优先于 value） | string | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 被标记的内容 |
