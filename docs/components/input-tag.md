# InputTag 标签输入框

标签行 + 内联输入框的标签输入（TDesign / Vant 均提供）。

> 端上适配：enter 走软键盘完成键（onConfirm），comma / space 走输入值尾字符判定
> （MP 无按键事件）；键盘导航 / backspace 删尾标签不接入。wxapp 的
> update:model-value 事件端上以 change 承载（连字符 + 冒号无法在 AXML 绑定）。

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">国风</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="输入后按完成键" readonly />
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="输入后按完成键"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前标签（受控：非空时同步回镜像） | string[] | `[]` |
| trigger | 提交触发键（enter / comma / space） | string | `enter` |
| placeholder | 占位符 | string | `''` |
| max | 标签上限（非正数不限制） | number | `0` |
| allow-duplicate | 允许重复标签 | boolean | `false` |
| readonly | 只读（不渲染输入框与关闭按钮） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 标签变化 | `{ value }` |
| onAdd | 新增标签 | `{ tag }` |
| onRemove | 删除标签 | `{ tag }` |
