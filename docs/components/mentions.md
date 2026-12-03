# Mentions 提及输入框

@ 提及输入框：输入尾部 @ 触发候选面板，选中写回 `prefix + label + 空格`（TDesign /
Ant Design Mini 均提供）。

> 端上适配：光标位置不可读取（MP input 的 onInput 不携带光标），一律以文本末尾
> 作为光标（仅支持「在文本尾部 @ 触发」，与 uniapp MP 分支同口径）；建议面板在
> 组件树内以内联 fixed style 定位 + SelectorQuery 度量 + share popper 纯数学；
> 键盘导航不接入（MP 无键盘事件）。wxapp 的 update:model-value 事件端上以
> change 承载（连字符 + 冒号无法在 AXML 绑定）。

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="你好 @张三 " readonly />
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入 @ 触发提及"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前文本（含 @ 片段） | string | `''` |
| options | 候选成员（label 写回文本，value 机器标识；可 disabled） | array | `[]` |
| prefix | 触发字符 | string | `@` |
| placeholder | 占位符 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| multiline | 多行（textarea 形态） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 文本变化 | `{ value }` |
| onSelect | 选中候选 | `{ option }` |
| onVisibleChange | 面板显隐 | `{ visible }` |
