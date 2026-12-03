# Signature

A signature canvas: `<canvas type="2d">` carries the pure drawing of share core/signature
(touch → `toSignaturePoint` normalization → `drawSmoothSegment` incremental smoothing,
`drawStroke` for the stroke tail on lift, and undo via snapshot + `redrawSnapshot` full redraw).
Custom pen color / line width / background color / guideline / eraser are supported,
and the empty-state placeholder and aria semantics are in place.

> **Platform difference (registered)**: mini-program templates do not support a DOM canvas (the pointer
> event chain that share targets for the web end is unavailable); this end consumes the same pure
> functions via canvas 2d, and the canvas context-acquisition chain is aligned with this repo's
> lh-chart / lh-circle-progress / lh-qrcode
> (`SelectorQuery.fields({ node: true })` + DPR physical pixel alignment).
> **Async positioning measurement**: `onTouchStart` measures the canvas's page coordinates via
> `.fields({ rect: true })`; move frames before the measurement completes stay put (the cache is
> invalidated after the page scrolls, and the position is re-measured). **Canvas color limitation**:
> `strokeStyle` does not resolve `var(--lh-*)`; when `pen-color` is not explicitly passed, a fallback
> constant sourced from the light tokens is used (the canvas pen color does not follow the `.dark`
> switch in dark mode; pass `pen-color` explicitly for a dark-mode pen). **Export difference**:
> on the web end `toDataURL` returns a dataURL synchronously, while the mini-program end's
> `Canvas.toDataURL` is implemented by the platform capability (the return-value form is subject to
> actual DevTools testing, R3); the component layer supports both the "direct string / Promise then"
> paths and uniformly returns the url via the `export` event. **Eraser degradation**:
> `eraser` is implemented via the component layer's `globalCompositeOperation = 'destination-out'`;
> the share snapshot only carries points without the stroke mode, so an undo redraw uses the
> **current eraser** composite mode — historical eraser strokes are redrawn as ordinary ink
> (use `clear()` and re-sign if exact erasure semantics are needed).

## Basic usage

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

A pen-down triggers `start` (`detail: { x, y }` are canvas coordinates); movement triggers
`signing` (same detail); lifting the pen triggers `end`.

## Methods

Call component methods via `selectComponent`:

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // undo the last stroke
  },
  onClear() {
    this.selectComponent('#signature').clear() // clear the canvas
  },
  onExport() {
    // type defaults to 'image/png'; quality is a 0-1 compression quality (effective for jpeg)
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

The `toDataURL` result is returned via the `export` event (the end difference is registered in the note above):

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` queries whether there is currently no stroke (snapshot criteria + the
`isCanvasBlank` pixel-level fallback).

## Guideline and background color

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

The guideline is a horizontal dashed line at the lower 2/3 of the canvas; the background color
fills the whole canvas (and serves as the base color for the empty-state check).

## Disabled and eraser

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

In the disabled state the root class adds `--disabled` (`pointer-events: none` + graying),
and pen-down emits no events; the eraser state adds `--eraser` and draws with the erase
composite mode.

## Accessibility

The root node has `aria-role="img"` + `aria-label`; the empty / non-empty two-state semantics are
provided by the logic layer ("Signature canvas, please sign" / "Signature canvas, content signed"),
and the empty-state placeholder text goes through the locale channel
(`signature.placeholder`, falling back to "Please sign", which takes effect automatically once
share adds the key).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| pen-color | Pen color (falls back to the canvas fallback constant when not passed) | `string` | `''` |
| line-width | Line width in px | `number` | `3` |
| background-color | Background color (the canvas is transparent when not passed) | `string` | `''` |
| disabled | Disable drawing | `boolean` | `false` |
| guideline | Guideline | `boolean` | `false` |
| height | Canvas height in px | `number` | `200` |
| eraser | Eraser mode (erases the path) | `boolean` | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| start | Pen down | `{ x: number, y: number }` |
| signing | Moving (high frequency) | `{ x: number, y: number }` |
| end | Pen lift (the stroke enters the snapshot) | `{}` |
| export | `toDataURL` result returned (end difference) | `{ url: string, type: string }` |

## Methods

| Method | Description | Parameters |
| --- | --- | --- |
| toDataURL | Export the canvas as a dataURL; the result is returned via the `export` event | `(type?: string, quality?: number)` |
| clear | Clear the canvas (snapshot reset + base redraw) | None |
| undo | Undo the last stroke (snapshot pop + full redraw) | None |
| isEmpty | Whether there is no stroke (returns a `boolean`) | None |

## Slots

No slots (the canvas is the entire view).
