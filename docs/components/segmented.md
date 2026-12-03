# Segmented 分段控制器

至少两个选项段的切换组，常用作页内视图切换。选项支持字符串快捷写法或
`{ label, value, disabled }` 对象形态。

> 键盘方向键导航端上无键盘事件，不实现。选中滑块为纯 CSS 过渡
> （share 的 `--checked` 修饰），模板不补滑块元素。

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">日</div>
    <div class="lh-segmented__option">周</div>
    <div class="lh-segmented__option">月</div>
    <div class="lh-segmented__option">年</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前值（受控 v-model） | string / number | — |
| options | 选项（字符串或 { label, value, disabled }） | array | `[]` |
| disabled | 整组禁用 | boolean | `false` |
| block | 撑满容器（选项平分宽度） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 选中变化（v-model 通路） | `{ value }` |
| onChange | 选中变化 | `{ value }` |
