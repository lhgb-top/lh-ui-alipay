# Descriptions 描述列表

成组展示键值信息的列表（plus / uniapp 同款，三库小程序端均未提供——本仓差异化项）。

> 端上适配：`column` 为固定 prop（小程序无媒体/容器查询，plus 的响应式降级不可用，默认 3）；
> `direction` / `size` 契约字段端上不保留；dl/dt/dd 换成 view + share BEM 类；
> 行内布局为内联 flex + 百分比 basis，样式经 styleToString 序列化。

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">用户信息</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">用户名</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">手机号</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">居住地</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">杭州</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-descriptions title="用户信息" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '用户名', value: 'lhgb' },
      { label: '备注', value: '跨列展示', span: 3 },
    ],
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（传入才渲染标题区） | string | — |
| column | 每行列数（固定值，无响应式降级；非法值兜底为 1） | number | `3` |
| border | 边框模式 | boolean | `false` |
| items | 条目（label / value / span） | array | `[]` |

## Item 结构

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| label | 标签 | string |
| value | 内容（number 归一字符串） | string / number |
| span | 占列数（钳制到 column，跨行换行） | number |

## Events

组件为纯展示型，无输出事件。
