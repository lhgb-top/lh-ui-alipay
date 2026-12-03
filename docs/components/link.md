# Link 文字链接

语义色 + 下划线形态的文字链接（Ant Design Mini / TDesign 均提供）。

> 端上适配：无 a 标签导航语义，点击统一走 click 事件交业务层；hover 下划线形态
> 端上不生效（无悬停语义），always / none 形态经 logic 层内联 style 落到 text 节点。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">默认链接</div>
    <div class="lh-link lh-link--primary">主要链接</div>
    <div class="lh-link lh-link--success">成功链接</div>
    <div class="lh-link lh-link--warning">警告链接</div>
    <div class="lh-link lh-link--danger">危险链接</div>
    <div class="lh-link lh-link--info">信息链接</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">常驻下划线</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">无下划线</div>
    <div class="lh-link lh-link--primary lh-link--disabled">禁用链接</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">查看详情</lh-link>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 语义类型（default / primary / success / warning / danger / info） | string | `default` |
| underline | 下划线形态（always / hover / none；hover 端上渲染为无） | string | `hover` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击（禁用时不触发） | `{}` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 链接文案 |
| prefix / suffix | 前后缀图标区 |
