# Segmented 分段選擇器

至少兩個選項段的切換群組，常用作頁內視圖切換。選項支援字串快捷寫法或
`{ label, value, disabled }` 物件形態。

> 鍵盤方向鍵導覽端上無鍵盤事件，不實作。選取滑塊為純 CSS 過渡
> （share 的 `--checked` 修飾），模板不補滑塊元素。

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">日</div>
    <div class="lh-segmented__option">週</div>
    <div class="lh-segmented__option">月</div>
    <div class="lh-segmented__option">年</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: '日', value: 'day' },
      { label: '周', value: 'week' },
      { label: '月', value: 'month', disabled: true },
      { label: '年', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前值（受控 v-model） | string / number | — |
| options | 選項（字串或 { label, value, disabled }） | array | `[]` |
| disabled | 整群組停用 | boolean | `false` |
| block | 撐滿容器（選項平分寬度） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onInput | 選取變化（v-model 通路） | `{ value }` |
| onChange | 選取變化 | `{ value }` |
