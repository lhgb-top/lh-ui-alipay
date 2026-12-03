# Anchor

Navigation links inside a scrolling container: highlights the current section and supports tap-to-jump (the TDesign Indexes / Anchors counterpart).

> On-platform adaptation (registered in the header comment, field measurement to be backfilled): offsets are computed by `my.createSelectorQuery()` (page scope) measuring the anchor rects and the container rect in batch by `#id` → the `computeAnchorOffsets` pure computation; on measurement failure Infinity is recorded (the comparison never matches). `currentTop` takes the `scroll-top` prop (written back from the page's onPageScroll). Tap-to-jump at the page level goes through `my.pageScrollTo({ selector: '#<id>', duration })`; inside a scroll-view the ancestor's scroll-top cannot be written, so only a `select` event is emitted (carrying the target scrollTop) for the consumer to bind back.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">Section one</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Section two</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Section three</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← The current highlight is computed from scroll-top and the anchor offsets</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Section one' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Anchor entries (id / title / children?; children express hierarchy, flattened + level-indented at render time) | array | `[]` |
| direction | Direction (vertical / horizontal) | string | `vertical` |
| scroll-top | Scroll position write-back (page onPageScroll) | number | `0` |
| active-id | Currently highlighted anchor (controlled; when not passed it is computed from offsets) | string | `''` |
| container | Container selector (scroll-view mode) | string | `''` |
| duration | Jump duration (ms) | number | `300` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onSelect | Anchor tap | `{ id, index, scrollTop }` (scrollTop is the target position; in scroll-view mode the consumer binds it back) |
