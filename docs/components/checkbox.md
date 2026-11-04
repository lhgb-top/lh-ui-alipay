# Checkbox 复选框

自绘视图形态（组件视觉与各端一致），勾选标记用 iconfont。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">已勾选</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">未勾选</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">禁用</span>
    </label>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法（单项受控）

```xml
<lh-checkbox label="同意用户协议" checked="{{checked}}" onChange="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## 列表多选（自行维护集合）

```xml
<lh-checkbox
  a:for="{{options}}"
  a:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  onChange="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 会提供 `lh-checkbox-group` 组件托管集合语义（对齐各端 form 组件）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 该项的值（集合模式下收集） | any | — |
| label | 标签文案 | string | — |
| disabled | 禁用 | boolean | `false` |
| checked | 受控选中态 | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标签之外的自定义内容 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 切换 | `{ checked, value }` |
