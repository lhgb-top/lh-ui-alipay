# Watermark

A watermark: a tiled layer overlaying protected content (`pointer-events:none` + selection-proof).
Two modes: text and image.

> **Platform differences (registered)**: this side uniformly uses the **CSS grid tiling** form (aligned with the
> uniapp /
> wxapp contract, no canvas tile) — view grid cells + a transform rotate tiling,
> and the tile position computation goes through the share core `layoutWatermarkCells` pure function; the container
> size is measured in the component scope via
> createSelectorQuery; the three web sides use a canvas dataURL background tiling.

## Basic usage

```xml
<lh-watermark content="lh-ui family" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Protected content: the watermark overlays this area without blocking interaction.</text>
  </view>
</lh-watermark>
```

## Image watermark and fullscreen

`image` takes precedence over `content`; `fullscreen` covers the viewport (fixed positioning):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Watermark text (multiple lines separated by `\n`); effective when image is not passed | `string` | `''` |
| image | Watermark image address; takes precedence over content when passed | `string` | `''` |
| opacity | Overall opacity (0-1) | `number` | `0.15` |
| rotate | Cell tile rotation angle | `number` | `-22` |
| gap-x | Horizontal gap in px | `number` | `100` |
| gap-y | Vertical gap in px (falls back to gap-x when not passed) | `number` | — |
| font-size | Text font size in px (falls back to the watermark.fontSize token when not passed) | `number` | — |
| font-color | Text color (falls back to the color.text.primary token when not passed) | `string` | — |
| z-index | Watermark layer z-index (falls back to zIndex.normal when not passed) | `number` | — |
| fullscreen | true covers the full screen; false is absolutely positioned relative to the nearest positioned parent | `boolean` | `false` |
| disabled | Turns off the watermark (the watermark layer is not rendered) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Protected content (the watermark overlays it) |

## Accessibility

The watermark layer is `aria-hidden="true"`; the root node has `aria-role="region"` + `aria-label`.
