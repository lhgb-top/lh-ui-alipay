# Step

A standalone step node (circle icon + title / description); pairs with the lh-steps data-driven container or assembles freely.

> Platform adaptation: on the wxapp side the positional props (index / status / clickable / lineLast) are passed down by the container via parent relations; on the Alipay side the container is a single data-driven component driven by items (no relations registration surface), so this component instead uses **standalone declarative props** — a tap emits `select` directly and the consumer writes the container's `current` back.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Place order</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Pay</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Ship</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Sign for</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-step title="Pay" description="Awaiting payment" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title | string | `''` |
| description | Description text | string | `''` |
| icon | Custom icon (highest priority in the fallback chain; finish ✓ / error ✕ / the index serve as fallbacks in order) | string | `''` |
| index | Step index (0-based; used for the icon fallback and the `select` callback payload) | number | `-1` |
| status | Step status (wait / process / finish / error) | string | `wait` |
| clickable | Clickable (a tap emits select) | boolean | `false` |
| line-last | Last item in the row (the connector is removed by the --line-last class) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onSelect | Tap (when clickable) | `{ index }` |
