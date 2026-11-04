# Radio 单选框

选中规则（share `isRadioChecked` 真源）：`model-value` 用 `Object.is` 等于该项 `value`。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">选项 A（选中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">选项 B</span>
    </label>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-radio label="选项 A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="选项 B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 该项的值 | any | — |
| label | 标签文案 | string | — |
| disabled | 禁用 | boolean | `false` |
| model-value | 当前选中值 | any | — |
| type | 语义类型（success / warning / error / info / danger） | string | `primary` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标签之外的自定义内容 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 选中某项 | `{ value }` |
