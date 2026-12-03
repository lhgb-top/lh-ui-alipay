# Countdown

A real-time countdown driven by wall-clock deltas (no drift when switching to the background); supports both a controlled direct-display mode and an uncontrolled self-running mode, with the format tokens `DD / HH / mm / ss / S`. The pure logic consumes `@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the Alipay DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Controlled direct display

The write-back event uniformly goes through `bindChange` (the established convention of this repo, since the hyphen-plus-colon event name update:model-value cannot be bound in camelCase form in AXML).

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Remaining milliseconds (controlled direct display: the component does not drive itself) | `number` | — |
| time | Uncontrolled total duration in ms (runs on its own via auto-start after mounting) | `number` | — |
| format | Format string (tokens `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Automatically starts after mounting in uncontrolled mode | `boolean` | `true` |
| millisecond | Per-frame refresh (recommended when the millisecond digit is displayed) | `boolean` | `false` |
| disabled | Disabled (grayed out and the timing paused) | `boolean` | `false` |
| aria-label | Accessible name (falls back to the formatted text when not passed) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Remaining-millisecond change (per-step callback in uncontrolled mode; the controlled write-back also goes through this event) | `{ value }` |
| finish | The countdown reaches zero | — |

## Accessibility

- The root element has `aria-role="timer"`; the accessible name comes from `aria-label` or the formatted text
