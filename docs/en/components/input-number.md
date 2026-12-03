# InputNumber

Accepts only standard numeric values; supports step buttons, boundary clamping, and precision convergence.

> The value is controlled: the built-in `<input>`'s onInput callback writes the value back via setData and emits the `input` event; the consumer must write value back for full control (same as lh-input).
> There are no keyboard arrow keys or mouse press-and-hold acceleration on-device: stepping is only triggered via the +/− buttons (`controls`); on blur, an out-of-range value is clamped back to [min, max]. The input keyboard is `type="digit"` (with a decimal point).

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Boundaries / step / precision

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Current value (null means empty, controlled) | number / null | `null` |
| min | Minimum value | number | `-Infinity` |
| max | Maximum value | number | `Infinity` |
| step | Step size | number | `1` |
| precision | Numeric precision (decimal places) | number | — |
| size | Size (small / medium / large) | string | Global config or `medium` |
| disabled | Whether disabled | boolean | `false` |
| controls | Whether to show the +/− control buttons | boolean | `true` |
| placeholder | Placeholder text | string | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Value change (the v-model channel) | `{ value }` |
| onChange | Value change (blur convergence / stepping) | `{ value }` |
| onIncrease / onDecrease | Step button tap | `{ value }` |
| onFocus / onBlur | Focus / blur (blur clamps back to the boundary) | `{ value }` (blur) |
