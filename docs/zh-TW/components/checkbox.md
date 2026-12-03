# Checkbox 核取方塊

自繪視圖形態（元件視覺與各端一致），勾選標記用 iconfont。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">已勾選</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">未勾選</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">停用</span>
    </label>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法（單項受控）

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

## 列表多選（自行維護集合）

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

> P1 會提供 `lh-checkbox-group` 元件託管集合語意（對齊各端 form 元件）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 該項的值（集合模式下收集） | any | — |
| label | 標籤文案 | string | — |
| disabled | 停用 | boolean | `false` |
| checked | 受控選取態 | boolean | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 標籤之外的自訂內容 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 切換 | `{ checked, value }` |
