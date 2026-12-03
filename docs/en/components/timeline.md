# Timeline

Visually presents time-flow information. Node data goes through the `items` prop (data-driven, replacing slotted child components); connector lines and dots are drawn by share styles; a display-only component with no events.

> Custom node dots (the dot slot) are not delivered on-device; they are uniformly the share-styled dots.
> Node semantic types: primary / success / warning / danger; hollow renders a hollow node.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">Application submitted</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">Review rejected: missing materials</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">Waiting for resubmission</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: 'Application submitted', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: 'Review approved', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: 'Review rejected: missing materials', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: 'Waiting for resubmission', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Node data (timestamp / content / type / hollow) | array | `[]` |
| mode | Layout mode (left / alternate left-right) | string | `left` |

## Events

None (display-only component).
