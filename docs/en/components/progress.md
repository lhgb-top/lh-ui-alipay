# Progress

A linear progress bar: track + filled segment + percentage text; the color / status / stroke width are configurable.

> On-device adaptation: `type="circle"` uses a real **canvas 2d rendering** (base ring + progress arc, with dpr converging to logical coordinates;
> silently skipped on old base libraries without a canvas 2d node). The canvas `strokeStyle` does not resolve `var(--lh-*)` —
> an explicit `color` takes precedence; when not set, a light-token fallback constant is picked by status, and **the arc color does not
> follow the `.dark` switch in dark mode** (pass `color` explicitly for dark mode). `color` only accepts a string (AXML cannot bind a function);
> the function form and custom `format` text are not supported on-device — the text always uses the rounded percentage.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

The percentage is clamped to 0-100 by the share `clampPercent`; when `percentage` reaches 100, the status is automatically derived as `success`.

## Custom color and status

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

A string `color` takes precedence over the status color; when `status` is explicitly specified, the automatic `success` derivation at 100 no longer applies.

## Stroke width and hidden text

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| percentage | Progress percentage (0-100, clamped) | number | `0` |
| type | Type (line / circle; circle is a canvas 2d rendering) | string | `line` |
| status | Status (normal / success / warning / exception; 100 is automatically success) | string | `normal` |
| color | Progress bar color (string; functions are not supported) | string | — |
| stroke-width | Stroke width (the height in px for the line form) | number | `6` |
| width | Circle canvas width (not consumed by the line form; kept for API alignment) | number | `126` |
| show-text | Whether to show the percentage text | boolean | `true` |

## Events

The component is purely presentational and has no output events.
