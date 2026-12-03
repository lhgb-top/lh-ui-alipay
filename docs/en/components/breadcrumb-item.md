# BreadcrumbItem

A standalone breadcrumb navigation item (link / text + separator + collapsed ellipsis), used with the lh-breadcrumb data-driven container or assembled on its own.

> On-platform adaptation: wxapp's positional props (index / isLast / isHidden / ellipsisBefore / separator) are handed down by the container via parent relations; the Alipay-side container is an items data-driven single component (no relations registration surface), so this component instead uses **standalone declarative props**. Link navigation emits a click event for the consumer to handle; when `to` is non-empty the component additionally fires my.navigateTo; an ellipsis tap emits expand for the consumer to write back the container's expanded state.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Home</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Order center</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Logistics details</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-breadcrumb-item label="Order center" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="Current page" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| label | Item text (fallback text for the default slot) | string | `''` |
| to | Navigation target (rendered as a link when non-empty and not the last item) | string | `''` |
| separator | Separator | string | `/` |
| index | Item index (used in the click callback) | number | `-1` |
| is-last | Last item (the current page, rendered as text) | boolean | `true` |
| is-hidden | Hidden when collapsed (skipped from rendering via a:if) | boolean | `false` |
| ellipsis-before | The collapsed ellipsis is rendered before this item | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Tap the link | `{ to, index }` |
| onExpand | Tap the ellipsis button | `{}` |
