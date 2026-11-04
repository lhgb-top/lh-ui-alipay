# Input 输入框

带浮动 label 的输入框（交互与 Material 3 floating label 一致，各端行为对齐）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">用户名</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="请输入用户名">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">备注</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="禁用状态" disabled>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-input label="用户名" placeholder="请输入用户名" value="{{value}}" onInput="onInput"></lh-input>
```

受控用法：`onInput` 回调里回写 value（与 vue3 的 v-model 语义一致）：

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## label 位置

```xml
<lh-input label="邮箱" label-position="top"></lh-input>
<lh-input label="验证码" label-position="left"></lh-input>
```

支持 `float`（默认，浮动）/ `top` / `left` / `right` / `bottom`。

## 字数统计

```xml
<lh-input label="备注" maxlength="{{20}}" show-word-limit></lh-input>
```

## 可清空 / 禁用 / 密码

```xml
<lh-input label="搜索" clearable></lh-input>
<lh-input label="密码" password></lh-input>
<lh-input label="只读" value="不可编辑" disabled></lh-input>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 输入值（受控） | string | `''` |
| type | 原生 input 类型（text/number/idcard/digit） | string | `text` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全局配置或 `medium` |
| label | 标签文案 | string | — |
| label-position | 标签位置 | string | `float` |
| placeholder | 占位文案 | string | — |
| password | 密码模式 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| show-word-limit | 显示字数统计 | boolean | `false` |
| maxlength | 最大长度（-1 为不限） | number | — |
| minlength | 最小长度（统计展示用） | number | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 输入 | `{ value }` |
| onChange | 值变化（同 input） | `{ value }` |
| onFocus | 聚焦 | — |
| onBlur | 失焦 | — |
| onClear | 清空按钮点击 | — |
