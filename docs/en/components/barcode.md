# Barcode

A one-dimensional barcode: a `<canvas type="2d">` canvas carries the share core
`encodeBarcode` → `drawBarcodeToCanvas` pure drawing (CODE128 A/B/C subset
auto-selection, EAN-13 check digit sourced identically to the web edition),
the canvas width takes the root container's measured width (module side length
= width / total module count), and the human-readable digits are a separate
`<text>` node. A purely presentational component with no events.

> **Platform difference (registered)**: share's `__svg` form targets the web;
> this platform consumes the same module bit array via canvas 2d; the canvas
> context retrieval chain is aligned with this repo's lh-qrcode
> (`SelectorQuery.fields({ node: true })` + dpr + `ctx.scale`). canvas 2d's
> `fillStyle` does not resolve `var(--lh-*)`: when `color` / `bg-color` are not
> explicitly passed, fallback constants sourced from the same light-mode
> tokens are used (in dark mode the canvas barcode color does not follow the
> `.dark` switch — pass `color` explicitly for a dark-mode barcode). When the
> root container measurement fails (no query / zero width), it falls back to
> a fixed-width form (`modules × 2px / module`).

## Basic usage

`value` is the content to encode (CODE128 supports ASCII only):

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`: `value` is a 12- or 13-digit number; 12 digits get a check
digit appended automatically, and a 13-digit value that fails the check is
degraded to the empty state (`console.warn` warning + canvas cleared):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Bar height and quiet zone

`height` is the bar height in px (default 64); `margin` is the left/right
quiet zone in modules (default 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Human-readable digits

`show-text` defaults to `false`; when enabled, monospace digits are rendered
below the canvas (13 digits including the check digit for EAN-13, the
original text for CODE128):

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Foreground / background color

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Invalid input fallback

When CODE128 contains non-ASCII characters (such as Chinese) or the EAN-13
check fails, `encodeBarcode` throws (the share contract), and the component
layer guards and degrades to the empty state: a `console.warn` warning + a
cleared canvas, without blocking page rendering.

## Accessibility

The root node carries `aria-role="img"` + `aria-label`; values longer than 32
characters are truncated with an ellipsis, and an empty value falls back to
the "barcode" semantics from locales.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Content to encode (a 12/13-digit number for EAN-13) | `string` | `''` |
| type | Encoding standard | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Bar height in px | `number` | `64` |
| margin | Left/right quiet zone in modules | `number` | `10` |
| color | Foreground color (bars) | `string` | `''` |
| bg-color | Background color | `string` | `''` |
| show-text | Human-readable digits at the bottom | `boolean` | `false` |

## No events

This component is purely presentational and emits no events.
