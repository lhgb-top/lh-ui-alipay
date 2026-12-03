# Slider 滑块

在给定的数值区间内拖动选择数值，支持刻度、区间（双滑块）与禁用。

> value 受控：拖动过程触发 `input` 事件，松手触发 `change` 事件；使用方需回写
> value 才能完全受控（与 lh-input 同款）。
> 端上无键盘与鼠标：拖动经 touch 事件，onTouchStart 缓存轨道 boundingClientRect
> （createSelectorQuery），move 用缓存算百分比。catchTouchMove 拦截页面滚动。
> vertical 纵向态端上不支持。

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 区间模式

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前值（range 时为 [起点, 终点]；null 收敛到 min） | number / [number, number] | `null` |
| min | 最小值 | number | `0` |
| max | 最大值 | number | `100` |
| step | 步长 | number | `1` |
| disabled | 是否禁用 | boolean | `false` |
| range | 是否区间模式（双滑块） | boolean | `false` |
| show-input | 是否在右侧显示当前值 | boolean | `false` |
| size | 尺寸（small / medium / large） | string | 全局配置 / `medium` |
| marks | 刻度（{ 数值: 文案 }） | object | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 拖动过程值变化（v-model 通路） | `{ value }` |
| onChange | 松手确认值 | `{ value }` |
