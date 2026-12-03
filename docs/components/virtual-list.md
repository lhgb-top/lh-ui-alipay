# VirtualList 虚拟列表

大数据量的定高虚拟列表：只渲染可视区间 + 过扫描行数的项。scrollTop 由
scroll-view 的 onScroll 事件 detail 取值，喂 share 共享内核 computeRange
（端上无 DOM scroll 监听）。

> 定高模式（默认）：`item-height` 是唯一项高来源。
> 动态高度模式（`estimated-item-height > 0` 开启）：首屏按估算高度渲染，
> 项高由 SelectorQuery 异步测量回填（share buildVirtualItems /
> patchMeasuredSize / findVirtualRange）。
> items 为数据驱动数组（label 字段渲染文案）：端上无 vue 的作用域插槽 / #default
> 渲染函数；自定义项内容可监听 `item-tap` 承接或以 lh-virtual-list 类名覆盖样式
> （addGlobalClass 开启）。
> 定位方案：scroll-view 定高容器内放 phantom 占位（撑总高制造滚动条），window
> 以 translateY 平移，项绝对定位（top = 相对偏移）。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">列表项 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表项 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表项 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">列表项 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `列表项 ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## 动态高度

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

项高不一时，传 `estimated-item-height`（>0）进入动态高度模式：首屏按估算
高度渲染，随后由 SelectorQuery 测量真实项高回填；`item-height` 同模式作
未被测量项的兜底。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 数据项（label 渲染文案，key 缺省回退 index） | array | `[]` |
| item-height | 单项高度 px（定高模式唯一项高来源；动态模式兜底） | number | `40` |
| estimated-item-height | 估算项高 px（>0 开启动态高度模式，首屏按估算渲染后测量回填） | number | `0` |
| height | 视口高度（数字 px 或 'NNpx' 字符串） | string / number | `300` |
| overscan | 过扫描行数 | number | `2` |
| key-field | key 字段名 | string | `key` |
| label-field | label 字段名 | string | `label` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onScroll | 滚动 | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | 列表项点按 | `{ index, item }` |
