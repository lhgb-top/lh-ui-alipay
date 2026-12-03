# Carousel 轮播

横向轮播：原生 `swiper` 封装（不手写手势），autoplay / interval / circular 映射 +
change 回发统一收口，自绘 dots（bottom 文档流 / overlay 叠加）。页序数学消费
`@lh-ui/share/lib/core/carousel/logic`。

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    山水第一页
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以支付宝开发者工具预览为准</p>

> **平台差异（登记）**：支付宝原生 AXML 无作用域插槽，页内容由使用方在默认插槽
> **直写原生 `swiper-item`**（透传形态），页数经 `count` 传入供自绘 dots——
> 与 web 三端「默认插槽多子自动计页」/ uniapp「items 数据驱动」不同；
> `show-arrow` 为 web 桌面端形态，本端不渲染；swiper 原生事件走驼峰 `onChange`。

## 基础用法

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 自动轮播与非循环

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">第一页</view></swiper-item>
  <swiper-item><view class="page">第二页</view></swiper-item>
  <swiper-item><view class="page">第三页</view></swiper-item>
</lh-carousel>
```

## 受控（model-value）

回写事件统一走 `bindChange`（本仓 update:model-value 连字符+冒号事件名无法在
AXML 驼峰绑定的既定口径）。

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前页序号（受控；不传非受控自走） | `number` | — |
| count | 页数（供自绘 dots；页内容在默认插槽直写 swiper-item） | `number` | `0` |
| autoplay | 自动轮播间隔 ms（0 / 不传 = 不自动） | `number` | `0` |
| loop | 循环回绕（映射 swiper 的 circular） | `boolean` | `true` |
| indicator | 指示器形态 | `"dots" \| "none"` | `'dots'` |
| indicator-position | 指示器位置 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 高度 px | `number` | `200` |
| show-arrow | web 桌面端左右箭头（本端不渲染，仅保留契约位） | `boolean` | `false` |
| disabled | 禁用（灰化并停用自动轮播） | `boolean` | `false` |
| aria-label | 无障碍名称（未传取页码播报） | `string` | — |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| change | 页面切换（autoplay / 手指 / 编程 current 统一收口） | `{ value }` |
| input | 受控页序回写（model-value 传入时随 change 一并触发） | `{ value }` |

## Slots

| 名称 | 说明 |
| --- | --- |
| default（默认） | 轮播页内容：直写原生 `swiper-item`，每项一页 |

## 无障碍

- 根元素 `aria-role="region"` + `aria-roledescription="carousel"`，可达名称取
  `aria-label` 或页码播报文案；dots 各点 `aria-label="n / total"`
