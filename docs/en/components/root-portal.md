# RootPortal

An overlay-hosting primitive: pins overlay content to the viewport layer, solving the problem of
overlays being covered by an ancestor's z-index (aligned with the lh-root-portal of uniapp / wxapp).

> On-device adaptation: the Alipay mini-program **has no native root-portal tag** (wxapp uses the native
> `<root-portal>` to escape the page tree on base library ≥ 2.25.2): this end is always an **in-page fixed view
> fallback form** — it does not escape the page node tree, and the layering relies on z-index allocation by
> the overlay module (incrementing from 2000; auto-assigned when the z-index prop is not passed);
> there is no on-device solution for being clipped by an ancestor's overflow, so the consumer must ensure
> the ancestor chain has no overflow clipping. The container is fixed at pointer-events: none so taps pass
> through to the page; each overlay restores pointer-events: auto on its own node. The container styles
> entirely come from logic-layer inline styles (share has no root-portal style source, and structural
> elements do not invent their own classes); this component has no acss output.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">Host content</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">Floating element hosted by the portal</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    Floating content
  </view>
</lh-root-portal>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| z-index | z-index (0 / when not passed, auto-assigned by the overlay module incrementing from 2000) | number | `0` |
