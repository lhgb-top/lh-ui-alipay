# ImagePreview

Image preview: **degraded to a thin wrapper over the native API** — this side does not draw its own mask / image layers / gesture areas; zooming and swiping come free from the `my.previewImage` native capability. The component itself only hosts the default slot (trigger wrapper) + `open` / `close` methods, keeping the API surface aligned with the six-side contract.

> **Platform difference (registered)**: the three web sides draw their own preview (portal + gestures), while the three mini-program sides degrade to a native `previewImage` thin wrapper (share core is the single source of truth for index computation). Alipay's `my.previewImage` `current` parameter is a **urls index (number)**, not a URL string as on WeChat (the index passed to this side's `open(index)` is normalized by share's `resolveImagePreviewIndex` before being passed straight through). `success` / `fail` callbacks: success → writes `model-value` back and emits a `change` event; fail → silent warning fallback (the actual callback timing is subject to verification in the Alipay DevTools, R3). `close()` is a per-side difference: Alipay has no programmatic API for closing the native preview, so `close()` only sets `model-value = -1` and emits a `close` event. `show-index` / `show-close` / `close-on-press-overlay` / `swipe-duration` / `min-zoom` / `max-zoom` are **placeholder props**: declared to align the six-side API surface, not consumed by the native preview, and registered as non-effective.

## Basic usage

The component wraps the trigger (default slot), and methods drive the native preview:

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">Preview images</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## Specifying the start index

The index of `open(index)` is normalized by share's `resolveImagePreviewIndex`: with `loop=true` (the default), out-of-range indices wrap modulo the total count (negatives included); with `loop=false` they are clamped to the first / last image:

```ts
this.selectComponent('#preview').open(2) // open from the 3rd image
this.selectComponent('#preview').open(4) // 3 images: loop wraps to index 1; non-loop clamps to the last image
```

## Closing

```ts
this.selectComponent('#preview').close()
```

Per-side difference: Alipay has no native close API, so `close()` only writes the controlled state back (`model-value = -1`) and emits a `close` event; see the registered note in the component header comment.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| images | Image URL list | `string[]` | `[]` |
| model-value | Current index (controlled; -1 = closed) | `number` | `-1` |
| loop | Circular paging | `boolean` | `true` |
| show-index | Show the index indicator (placeholder, not consumed by the native preview) | `boolean` | `true` |
| swipe-duration | Swipe animation duration in ms (placeholder, not consumed by the native preview) | `number` | `300` |
| close-on-press-overlay | Close on mask tap (placeholder, not consumed by the native preview) | `boolean` | `true` |
| show-close | Show the close button (placeholder, not consumed by the native preview) | `boolean` | `true` |
| min-zoom | Pinch-zoom lower bound (placeholder; the native preview manages zoom itself) | `number` | `1` |
| max-zoom | Pinch-zoom upper bound (placeholder; the native preview manages zoom itself) | `number` | `3` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Fires when the native preview is successfully invoked (the open success path) | `{ index: number }` |
| close | Fires when `close()` is called | `{}` |

## Methods

Call them on the component instance obtained via `selectComponent`:

| Method | Description | Params |
| --- | --- | --- |
| open | Invokes the native preview; the index is normalized (default 0; loop wraps / non-loop clamps) before calling `my.previewImage`, and on success writes `model-value` back and emits `change` | `index?: number` |
| close | Close (per-side difference: no native close API; sets `model-value = -1` and emits `close`) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger wrapper (the tap logic is bound by the consumer; the component does not intercept it) |
