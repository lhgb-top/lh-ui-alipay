# Text 文本

排版级别 / 语义色 / 布尔修饰 / 省略 / 复制的文本组件（Ant Design Mini / Vant / TDesign 均提供）。

> 端上适配：view 无文本装饰渲染能力，underline 修饰经 logic 层内联 style 落到
> `<text>` 内容节点；copyable 以 `copy-text` 为复制内容来源（MP 无法探测插槽文本），
> 复制走 `my.setClipboard`，成功后文案短暂切为「已复制」。

<div class="sim-frame">
  <div class="lh-text lh-text--h1">h1 级标题文本</div>
  <div class="lh-text lh-text--h2">h2 级标题文本</div>
  <div class="lh-text lh-text--p">正文文本（p 级别）。</div>
  <div class="lh-text lh-text--caption">说明文本（caption 级别）。</div>
  <div class="lh-text lh-text--secondary">次要文本</div>
  <div class="lh-text lh-text--success">成功文本</div>
  <div class="lh-text lh-text--warning">警告文本</div>
  <div class="lh-text lh-text--danger">危险文本</div>
  <div class="lh-text lh-text--strong">加粗文本</div>
  <div class="lh-text lh-text--underline">下划线文本</div>
  <div class="lh-text lh-text--mark">标记文本</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">禁用文本</div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-text level="h2" type="danger">标题文本</lh-text>
<lh-text ellipsis="{{true}}">单行省略文本……</lh-text>
<lh-text copyable copy-text="要复制的内容" onCopy="onCopy">可复制文本</lh-text>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| level | 排版级别（h1~h6 / p / caption） | string | `p` |
| type | 语义颜色（default / secondary / success / warning / danger） | string | `default` |
| strong | 加粗 | boolean | `false` |
| italic | 斜体 | boolean | `false` |
| underline | 下划线 | boolean | `false` |
| mark | 高亮标记 | boolean | `false` |
| code | 代码形态 | boolean | `false` |
| ellipsis | 省略：true 单行，数值为多行行数 | boolean / number | `false` |
| copyable | 可复制（copy-text 为内容来源） | boolean | `false` |
| copy-label | 复制按钮文案 | string | `复制` |
| copy-text | 复制内容（端内唯一可靠来源） | string | `''` |
| disabled | 禁用（复制按钮不渲染） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onCopy | 复制成功 | `{ text }` |
