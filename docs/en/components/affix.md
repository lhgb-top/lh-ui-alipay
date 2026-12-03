# Affix

Pins a page element at a specified position (the Sticky counterpart of TDesign / Ant Design Mini).

> On-platform dual path (registered in the header comment, field measurement to be backfilled): with only `offset-top` it runs on **CSS sticky** (`position: sticky; top: Npx` inline mapping, zero measurement); `offset-bottom > 0` or a specified target enters **precise mode** — during the ready phase the placeholder rect is measured as the baseline, the scroll input is written back by the consumer via the `scroll-top` prop (page onPageScroll / scroll-view onScroll) and fed into the share `isAffixFixed` pure function. After fixed detaches from the flow, an equal-height placeholder uses inline styles (share has no placeholder BEM; do not invent classes).
>
> Limitation: the component cannot listen to ancestor scroll containers; when `scroll-top` is not bound, the precise path does not take effect.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">Top-fixed element</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">Top-fixed element</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| offset-top | Offset from the top (px; setting only this goes through CSS sticky) | number | `0` |
| offset-bottom | Offset from the bottom (>0 enters precise mode) | number | `0` |
| disabled | Disable pinning | boolean | `false` |
| scroll-top | Scroll position write-back (the scroll input of precise mode, bound by the consumer) | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | Pinned content |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onFixedChange | Fixed state change | `{ fixed }` |
