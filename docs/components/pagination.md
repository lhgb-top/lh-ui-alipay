# Pagination 分页

当数据量过多时，使用分页分解数据。页码区间（含省略号）与钳制全部走 share core
纯函数；条数切换用支付宝原生 `<picker mode="selector">` 承载。

> 受控 / 非受控双模式：外层传 `current` 即受控同步内部值，不传则内部值驱动渲染。
> 跳页输入为「编辑草稿 + 失焦 / 确认一次性提交」，空串 / 非法数字不跳页。
> 前后翻页 / 页码按钮为 view 自绘点击，边界禁用以点击拦截表达。

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">共 120 条</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## 完整功能

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size 建议由外层受控回写
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| total | 数据总数 | number | `0` |
| page-size | 每页条数 | number | `10` |
| current | 当前页（1 起；不传为非受控） | number | — |
| page-sizes | 每页条数选项 | array | `[10, 20, 30, 40]` |
| show-total | 是否显示总条数 | boolean | `false` |
| show-size-changer | 是否显示每页条数切换（picker） | boolean | `false` |
| show-jumper | 是否显示跳页输入 | boolean | `false` |
| simple | 紧凑模式 | boolean | `false` |
| disabled | 是否禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 当前页变化（v-model 通路） | `{ value }` |
| onChange | 当前页变化 | `{ current }` |
| onSizeChange | 每页条数变化 | `{ size }` |
