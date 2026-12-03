# Rate

A rating component. The star glyph is an iconfont font node; the full / half / empty three states
are expressed via the share BEM color classes.

> The value is controlled: tapping a star triggers the `input` / `change` events, which are written back by the outside.
> Half-star decision: when allowHalf is set, a whole or half star is decided by the tap position relative to
> the star element's midpoint (the `.lh-rate__star` node rect is measured with createSelectorQuery);
> if the measurement fails, it falls back to a whole star.
> Per-star texts[] are not supported on-device; the score text uses the locale's "{n} stars" and can be
> overridden by score-template.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 stars</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Half star and score text

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Current score (controlled) | number | `0` |
| max | Star count upper limit | number | `5` |
| allow-half | Whether to allow half stars | boolean | `false` |
| readonly | Whether read-only | boolean | `false` |
| disabled | Whether disabled | boolean | `false` |
| show-text | Whether to show the score text | boolean | `false` |
| score-template | Score text template ('{n} stars' form) | string | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Score change (v-model channel) | `{ value }` |
| onChange | Score change | `{ value }` |
