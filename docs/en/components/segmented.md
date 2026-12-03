# Segmented

A switch group of at least two option segments, commonly used for in-page view switching.
Options support a string shorthand or the `{ label, value, disabled }` object form.

> There are no keyboard events on-device, so arrow-key navigation is not implemented.
> The selected thumb is a pure CSS transition (the share `--checked` modifier);
> the template does not add a thumb element.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">Day</div>
    <div class="lh-segmented__option">Week</div>
    <div class="lh-segmented__option">Month</div>
    <div class="lh-segmented__option">Year</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month', disabled: true },
      { label: 'Year', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current value (controlled v-model) | string / number | — |
| options | Options (strings or { label, value, disabled }) | array | `[]` |
| disabled | Disable the whole group | boolean | `false` |
| block | Fill the container (options evenly split the width) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Selection change (v-model channel) | `{ value }` |
| onChange | Selection change | `{ value }` |
