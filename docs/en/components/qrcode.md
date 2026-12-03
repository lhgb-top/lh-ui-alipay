# Qrcode

A QR code: a `<canvas type="2d">` canvas carries the pure drawing of the share core's
`encodeQrcode` → `drawQrcodeToCanvas` (the encoding / error correction / mask-optimization source of truth
is shared with the web end). The canvas width and height = `size` px, and the single-module pixel side length =
`size / (modules per side + quiet zones on both sides)`.
A purely presentational component with no events.

> **Platform difference (registered)**: mini-program templates do not support SVG (the share `__svg` form targets
> the web end); this end consumes the same encoding matrix via canvas 2d, and the canvas context-acquisition chain
> is aligned with this repo's lh-chart / lh-circle-progress (`SelectorQuery.fields({ node: true })`).
> The canvas 2d `fillStyle` does not resolve `var(--lh-*)`: when `color` /
> `bg-color` is not explicitly passed, fallback constants sourced from the light tokens are used
> (the canvas code color does not follow the `.dark` switch in dark mode; pass `color` explicitly for a dark-mode code).
> The `mask` is an internal share optimization parameter — it is not exposed on the props surface and is fixed
> to automatic optimization on-device.

## Basic usage

`value` is the text to encode (UTF-8; Chinese is supported):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## Size

`size` is the canvas side length (px):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## Error correction level

`level` is `L` / `M` / `Q` / `H` (default `M`); the higher the level, the stronger the error correction,
and the larger the version required for the same text may be:

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## Specifying the version and quiet zone

`version` is 1-40 (0 = automatically select the smallest version that fits); `margin` is the number of
quiet-zone modules (default 4):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## Custom foreground / background color

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Over-capacity degradation

When the text exceeds the v40-`level` capacity (e.g. 2000+ bytes), `encodeQrcode` throws,
and the component layer guards with try/catch and degrades to the empty state: a `console.warn` alert +
a cleared canvas, without blocking the page rendering.

## Accessibility

The root node has `aria-role="img"` + `aria-label`; `label` provides a custom accessible name,
and when not passed, the truncated `value` (first 32 characters + an ellipsis) serves as the semantic fallback:

```xml
<lh-qrcode value="{{payUrl}}" label="Payment QR code" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Text to encode (UTF-8; an empty string = the empty state, canvas cleared) | `string` | `''` |
| level | Error correction level | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Version 1-40 (0 = automatic) | `number` | `0` |
| margin | Number of quiet-zone modules | `number` | `4` |
| color | Foreground color (module color) | `string` | `''` |
| bg-color | Background color | `string` | `''` |
| size | Canvas side length in px | `number` | `120` |
| label | Accessible name | `string` | `''` |

## No events

This component is purely presentational and emits no events.
