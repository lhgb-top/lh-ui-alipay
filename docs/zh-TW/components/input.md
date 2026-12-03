# Input 輸入框

帶浮動 label 的輸入框（互動與 Material 3 floating label 一致，各端行為對齊）。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">使用者名稱</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="請輸入使用者名稱">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">備註</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="停用狀態" disabled>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-input label="用户名" placeholder="请输入用户名" value="{{value}}" onInput="onInput"></lh-input>
```

受控用法：`onInput` 回呼裡回寫 value（與 vue3 的 v-model 語意一致）：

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

支援 `float`（預設，浮動）/ `top` / `left` / `right` / `bottom`。

## 字數統計

```xml
<lh-input label="备注" maxlength="{{20}}" show-word-limit></lh-input>
```

## 可清空 / 停用 / 密碼

```xml
<lh-input label="搜索" clearable></lh-input>
<lh-input label="密码" password></lh-input>
<lh-input label="只读" value="不可编辑" disabled></lh-input>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 輸入值（受控） | string | `''` |
| type | 原生 input 型別（text/number/idcard/digit） | string | `text` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全域設定或 `medium` |
| label | 標籤文案 | string | — |
| label-position | 標籤位置 | string | `float` |
| placeholder | 佔位文案 | string | — |
| password | 密碼模式 | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| show-word-limit | 顯示字數統計 | boolean | `false` |
| maxlength | 最大長度（-1 為不限） | number | — |
| minlength | 最小長度（統計展示用） | number | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 輸入 | `{ value }` |
| onChange | 值變化（同 input） | `{ value }` |
| onFocus | 聚焦 | — |
| onBlur | 失焦 | — |
| onClear | 清空按鈕點選 | — |
