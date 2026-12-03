# TimelineItem

A standalone timeline node (dot + timestamp + content) that works with the lh-timeline data-driven container or assembles independently.

> On-device adaptation: wxapp's position params (side / isLast / mode) are delivered
> by the container via parent relations; the Alipay-side container is an
> items data-driven single component (no relations registration surface), so this
> component instead uses **standalone declarative props**. The connector line and
> the dot are drawn by share styles (pseudo-elements + class names).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">Order created</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">Payment successful</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">Order closed</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">Payment successful</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">Order closed</lh-timeline-item>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| timestamp | Timestamp text | string | `''` |
| type | Node semantic type (primary / success / warning / danger; empty = the default primary color) | string | — |
| hollow | Hollow node | boolean | `false` |
| side | Node side (left / right; in alternate mode it is computed by the consumer) | string | `left` |
| mode | Container mode (left / alternate; a registered contract, expressed via the side class) | string | `left` |
| is-last | Last item (the connector line is hidden by the --last class) | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Node content |
| dot | Custom node dot |
