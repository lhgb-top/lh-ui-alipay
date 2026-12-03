# Space

Consistent spacing between components; preset tiers map to spacing tokens, and pixel values are also supported.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">A</button>
    <button class="lh-button lh-button--default lh-button--small">B</button>
    <button class="lh-button lh-button--default lh-button--small">C</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Vertical large</button>
    <button class="lh-button lh-button--default lh-button--small">Vertical large</button>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-space size="small">
  <lh-button size="small">Button 1</lh-button>
  <lh-button size="small">Button 2</lh-button>
</lh-space>
```

## Vertical and custom spacing

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Item 1</lh-button>
  <lh-button>Item 2</lh-button>
</lh-space>

<!-- A pixel number / a [horizontal, vertical] array (passed as an AXML literal, no data needed) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| direction | Layout direction (horizontal / vertical) | string | `horizontal` |
| size | Spacing: `small` / `medium` / `large` / a pixel number / [horizontal, vertical] | string / number / number[] | `medium` |
| wrap | Whether to wrap (horizontal only) | boolean | `true` |
| alignment | Alignment (start / center / end / baseline) | string | `start` |

## Slots

| Slot | Description |
| --- | --- |
| default | Children of the spacing container |
