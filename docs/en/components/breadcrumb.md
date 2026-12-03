# Breadcrumb

Displays the path of the current page and lets you quickly return to any previous level. Item data goes through the `items` prop (data-driven, replacing slotted child components).

> Link navigation is event-driven: tapping a non-last item with a `to` emits `item-click { index, item, to }`, and the consumer executes `my.navigateTo` itself (the component does not couple to navigation APIs).
> After an ellipsis tap, all items expand (internal state expanded; once expanded, maxItems no longer takes effect).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Home</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Activity management</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Activity details</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'Home', to: '/pages/index/index' },
      { label: 'Activity management', to: '/pages/index/index' },
      { label: 'Activity details' },
    ],
  },
  onItemClick(e) {
    // Only non-last items with `to` respond (the last item is the current location)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## Collapse

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

Collapse rule: the first item + an ellipsis + the last `maxItems - 1` items; a value below 2 means no collapsing.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Breadcrumb item data (label / to) | array | `[]` |
| separator | Separator character | string | `/` |
| max-items | Maximum number of visible items (below 2, no collapsing) | number | `0` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onItemClick | Tap a non-last item with a to | `{ index, item, to }` |
