# Slider

Drag to select a value within a given numeric range; supports marks, range mode (double slider), and disabled.

> `value` is controlled: dragging fires the `input` event and releasing fires the `change` event; the consumer must write `value` back for full control (same as lh-input).
> There is no keyboard or mouse on-device: dragging goes through touch events; onTouchStart caches the track's boundingClientRect (createSelectorQuery), and move computes the percentage from the cache. catchTouchMove intercepts page scrolling.
> The vertical orientation is not supported on this side.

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
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Range mode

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Current value ([start, end] in range mode; null collapses to min) | number / [number, number] | `null` |
| min | Minimum value | number | `0` |
| max | Maximum value | number | `100` |
| step | Step size | number | `1` |
| disabled | Whether to disable | boolean | `false` |
| range | Whether range mode is on (double slider) | boolean | `false` |
| show-input | Whether to show the current value on the right | boolean | `false` |
| size | Size (small / medium / large) | string | Global config or `medium` |
| marks | Marks ({ value: label }) | object | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Value change during dragging (the v-model channel) | `{ value }` |
| onChange | Confirmed value on release | `{ value }` |
