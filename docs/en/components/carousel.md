# Carousel

A horizontal carousel: a thin wrapper over the native `swiper` (no hand-rolled gestures); autoplay / interval / circular are mapped through, change events are funneled into a single sink, and the dots are custom-drawn (bottom in-flow / overlay). The page-index math consumes `@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Landscape page 1
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the Alipay DevTools preview for the real effect</p>

> **Platform difference (registered)**: native Alipay AXML has no scoped slots, so page content is written directly as native `swiper-item` elements in the default slot (pass-through form), and the page count is passed in via `count` to feed the custom-drawn dots — unlike the three web ends, where "multiple children in the default slot auto-counts pages", or uniapp, which is items-data-driven;
> `show-arrow` is a web desktop form and is not rendered on this end; the native swiper events go through the camelCase `onChange`.

## Basic usage

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">First page</view></swiper-item>
  <swiper-item><view class="page">Second page</view></swiper-item>
  <swiper-item><view class="page">Third page</view></swiper-item>
</lh-carousel>
```

## Autoplay and non-circular

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">First page</view></swiper-item>
  <swiper-item><view class="page">Second page</view></swiper-item>
  <swiper-item><view class="page">Third page</view></swiper-item>
</lh-carousel>
```

## Controlled (model-value)

The write-back event uniformly goes through `bindChange` (the established convention of this repo, since the hyphen-plus-colon event name update:model-value cannot be bound in camelCase form in AXML).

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current page index (controlled; when not passed, it runs uncontrolled on its own) | `number` | — |
| count | Number of pages (feeds the custom-drawn dots; page content is written directly as swiper-item in the default slot) | `number` | `0` |
| autoplay | Autoplay interval in ms (0 / not passed = no autoplay) | `number` | `0` |
| loop | Loop wrap-around (maps to the swiper's circular) | `boolean` | `true` |
| indicator | Indicator form | `"dots" \| "none"` | `'dots'` |
| indicator-position | Indicator position | `"bottom" \| "overlay"` | `'bottom'` |
| height | Height in px | `number` | `200` |
| show-arrow | Left/right arrows on web desktop (not rendered on this end; the contract slot is kept only) | `boolean` | `false` |
| disabled | Disabled (grayed out and autoplay stopped) | `boolean` | `false` |
| aria-label | Accessible name (falls back to the page-number announcement when not passed) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Page switch (a single sink for autoplay / finger / programmatic current) | `{ value }` |
| input | Controlled page-index write-back (triggered along with change when model-value is passed) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Carousel page content: write native `swiper-item` elements directly; each item is one page |

## Accessibility

- The root element has `aria-role="region"` + `aria-roledescription="carousel"`; the accessible name comes from `aria-label` or the page-number announcement text, and each dot has `aria-label="n / total"`
