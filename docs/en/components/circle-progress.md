# CircleProgress

A circular progress indicator: a `<canvas type="2d">` canvas carries the track circle and the progress arc (drawn directly by share's `drawCircleTrack` / `drawCircleArc` pure functions; the geometry and angle conversions are from the same source as the web end), and the text is overlaid at the ring's center with an absolutely positioned `view`. A purely controlled component with no events.

> **Platform difference (registered)**: mini-program templates do not support SVG (share's `__svg` / `__track` /
> `__arc` forms target the web end); this end uses canvas 2d to consume the same geometry conversions; the canvas context-acquisition chain is aligned with this repo's lh-chart (`SelectorQuery.fields({ node: true })`).
> canvas 2d's `strokeStyle` does not resolve `var(--lh-*)`: when `color` /
> `track-color` is not explicitly passed, it falls back to constants from the same source as the light tokens (in dark mode the canvas arc color does not switch along with `.dark`; pass `color` explicitly if you need a dark-mode arc color) — registered in the same way as the lh-progress circle form.
> `format` is a function prop, which mini-program data binding does not support; it is always null on-device, and the text is fixed to a rounded percentage.

## Basic usage

`model-value` is controlled (0-100, clamped automatically):

```xml
<lh-circle-progress model-value="{{50}}" />
```

## Size and stroke width

`size` is the ring diameter (px), and `stroke-width` is the stroke width (px):

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## Custom colors

`color` accepts a single-color string or a gradient color array (the first and last entries of the array serve as the gradient endpoints);
`track-color` is the track color:

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## Direction and start angle

`clockwise` (true by default) controls the arc's direction of travel; `start-angle` is the start angle
(in degrees, 0 = the 12 o'clock direction, positive clockwise):

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## Linecap and hiding the text

`linecap` is the stroke end shape (`round` / `butt` / `square`, round by default);
`show-text` turns off the default text inside the ring (the `--no-text` modifier is appended to the root class):

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## Accessibility

The root node carries `aria-role="progressbar"` + the value-range semantics of `aria-valuenow / aria-valuemin /
aria-valuemax`; `label` provides a custom accessible name:

```xml
<lh-circle-progress model-value="{{80}}" label="File upload progress" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Progress percentage 0-100 (controlled, clamped automatically) | `number` | `0` |
| size | Ring size in px (diameter) | `number` | `120` |
| stroke-width | Stroke width in px | `number` | `6` |
| color | Progress color: a single color or a gradient color array | `string \| string[]` | `''` |
| track-color | Track color | `string` | `''` |
| clockwise | Clockwise | `boolean` | `true` |
| start-angle | Start angle (degrees, 0 = the 12 o'clock direction) | `number` | `0` |
| show-text | Show the default percentage text | `boolean` | `true` |
| format | Text formatter (function props are not supported on-device; placeholder) | `null` | `null` |
| linecap | Stroke end shape | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Accessible name | `string` | `''` |

## No events

This component is a purely controlled presentational component and emits no events.
