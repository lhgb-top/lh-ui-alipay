# VirtualList

A fixed-height virtual list for large data volumes: only the items in the visible range plus overscan rows are rendered. scrollTop is taken from the scroll-view's onScroll event detail and fed to the share shared core computeRange (there is no DOM scroll listening on-device).

> Fixed-height mode (default): `item-height` is the only item-height source.
> Dynamic-height mode (enabled when `estimated-item-height > 0`): the first screen renders at the estimated heights,
> and item heights are measured asynchronously by SelectorQuery and filled back in
> (share buildVirtualItems / patchMeasuredSize / findVirtualRange).
> items is a data-driven array (the label field renders the text): there are no Vue scoped slots / #default
> render functions on-device; custom item content can be handled by listening to `item-tap`, or styles can be
> overridden via the lh-virtual-list class names
> (addGlobalClass enabled).
> Positioning scheme: a phantom placeholder sits inside the fixed-height scroll-view container (stretching to the
> total height to create the scrollbar), the window
> is translated by translateY, and items are absolutely positioned (top = relative offset).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">List item 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">List item 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">List item 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">List item 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `List item ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## Dynamic height

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

When item heights vary, pass `estimated-item-height` (>0) to enter dynamic-height
mode: the first screen renders at the estimated heights, and the real item heights
are then measured by SelectorQuery and filled back in; `item-height` serves in the
same mode as the fallback for items that have not been measured.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Data items (label renders the text; key falls back to the index when absent) | array | `[]` |
| item-height | Single item height in px (the only item-height source in fixed-height mode; the fallback in dynamic mode) | number | `40` |
| estimated-item-height | Estimated item height in px (>0 enables dynamic-height mode; the first screen renders at the estimate and is then measured and filled back in) | number | `0` |
| height | Viewport height (a number in px or an 'NNpx' string) | string / number | `300` |
| overscan | Overscan rows | number | `2` |
| key-field | key field name | string | `key` |
| label-field | label field name | string | `label` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onScroll | Scroll | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | List item tap | `{ index, item }` |
