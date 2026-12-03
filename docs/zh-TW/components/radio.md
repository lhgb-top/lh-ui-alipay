# Radio 單選鈕

選取規則（share `isRadioChecked` 真源）：`model-value` 用 `Object.is` 等於該項 `value`。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">選項 A（選取）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">選項 B</span>
    </label>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 該項的值 | any | — |
| label | 標籤文案 | string | — |
| disabled | 停用 | boolean | `false` |
| model-value | 當前選取值 | any | — |
| type | 語意型別（success / warning / error / info / danger） | string | `primary` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 標籤之外的自訂內容 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 選取某項 | `{ value }` |
