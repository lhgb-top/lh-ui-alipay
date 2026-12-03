# Card

An information-aggregating card container that supports a title, a loading skeleton, and a pressed state.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">Landscape Notes</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">Like a mayfly in the world, a mere drop in the ocean.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-card title="Landscape Notes">
  <text>Like a mayfly in the world, a mere drop in the ocean.</text>
</lh-card>
```

## Clickable and footer slot

```xml
<lh-card title="Clickable card" clickable onClick="onCardTap">
  <text>Pressing anywhere on the card triggers the click event.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer slot</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## Loading state

When `loading`, the content area is occupied by a three-line skeleton (the shimmer-sweep animation from the share styles source):

```xml
<lh-card title="Loading" loading></lh-card>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Card title (content can be appended to the right of the title row via the extra named slot) | string | — |
| shadow | When to show the shadow (always / hover / never; mini-programs have no hover, the hover option renders as always) | string | `always` |
| clickable | Whole card clickable (emits click when tapped) | boolean | `false` |
| loading | Loading state: the content area is occupied by a skeleton | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Card content |
| extra | Content on the right of the title row (requires title) |
| footer | Card bottom action area |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Whole-card tap (only triggered when clickable) | — |
