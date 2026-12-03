# BackTop

A return-to-top button that appears once the scroll distance exceeds a threshold (the TDesign counterpart).

> On-platform adaptation (registered in the header comment): share's `resolveScrollTarget` / `getScrollTop` / `backToTop` / `supportsScrollEnd` (which reach directly into document.querySelector / window.scrollTo / matchMedia) are dropped and not imported (spec reverse assertion). Visibility is driven by the `scroll-top` prop (written back from the page's onPageScroll); returning to the top at the page level goes through `my.pageScrollTo({ scrollTop: 0, duration })`, and inside the component (scroll-view mode) the built-in scroll-view takes over the slot and setData sets scroll-top to 0. The fade transition classes (Vue transition semantics) are not imported on this platform; show/hide goes through `a:if`.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">Top</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visibility-height | Visibility threshold (px) | number | `200` |
| duration | Return-to-top duration (ms) | number | `300` |
| target | Target selector (registered for scroll-view mode) | string | `page` |
| scroll-top | Scroll position write-back (page onPageScroll) | number | `0` |
| height | Trigger height (a number gets px appended) | number / string | — |
| right | Offset from the right | number | `20` |
| bottom | Offset from the bottom | number | `20` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Button tap (the return-to-top action is performed by the consumer, or automatically in the component's scroll-view mode) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger content (defaults to the built-in button) |
