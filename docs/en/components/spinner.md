# Spinner

A lightweight spinning loading indicator (the inline form of the loading service; both Vant and TDesign ship it as a standalone component).

> Platform adaptation: the share SVG stroke ring is downgraded to a view + border ring (three sides in currentColor + a transparent left side ≈ a 72% arc); the rotation animation reuses share's `lh-spinner__circle` class (`lh-spinner-rotate` keyframes); share styles ship no size modifier classes — the diameter goes through the `LH_SPINNER_SIZE_PX` inline style (mini=12 / small=14 / medium=20 / large=26 / x-large=40).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 16px;">
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 14px; height: 14px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 20px; height: 20px;"></div></div>
    <div class="lh-spinner"><div class="lh-spinner__circle" style="width: 26px; height: 26px;"></div></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-spinner></lh-spinner>
<lh-spinner size="large" color="#2B4C7C"></lh-spinner>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| size | Size (mini / small / medium / large / x-large; unknown values fall back to medium) | string | `medium` |
| color | Color (defaults to currentColor inheritance) | string | — |

## Events

The component is purely presentational and emits no events.
