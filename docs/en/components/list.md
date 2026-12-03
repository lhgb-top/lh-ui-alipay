# List

Infinite scroll-to-bottom loading (paginated streaming): backed by `scroll-view` (`scroll-y` + `lower-threshold` +
`onScrollToLower`); the state machine and the bottom threshold consume `@lh-ui/share/lib/core/list/logic`;
the loading indicator embeds `lh-spinner`, and the finished / error texts come from the share locale pack.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Landscape 1</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Flowers and birds 2</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Figures 3</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">No more data</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

> **Platform difference (registered)**: the scroll carrier is the component's own self-rendered `scroll-view` (the `height` prop
> sets the container height); page-level scrolling scenarios are driven by the consumer's page itself (the component works in a controlled manner).
> `empty-text` / the empty slot do not take effect on this end because the content count is unavailable (the mini-program runtime
> cannot obtain the default slot's child node list); if an empty state is needed, use `finished` plus a self-rendered `lh-empty`.

## Basic usage

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Landscape 1', 'Flowers and birds 2'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Data fetched: append items and set loading=false; when exhausted set finished=true; on failure set error=true
      this.setData({ items: this.data.items.concat(['Figures 3']), loading: false })
    }, 800)
  },
})
```

## Failed retry

In the `error` state the bottom renders "Load failed, tap to retry"; after a tap the component writes back `update:error` and
re-emits `load` (the consumer fetches data).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| loading | Loading (the bottom renders the loading slot; the bottom threshold is not re-triggered while loading) | `boolean` | `false` |
| finished | All loaded (the bottom renders "No more data" and bottom-threshold listening stops) | `boolean` | `false` |
| error | Load failed (the bottom renders the retry entry; a tap re-emits load) | `boolean` | `false` |
| offset | Bottom threshold lead-in px (maps to scroll-view's lower-threshold) | `number` | `100` |
| immediate-check | Check once right after mount (load is emitted directly if the first screen is already at the bottom) | `boolean` | `true` |
| height | Scroll container height in px (0 = not set, left to the consumer's container constraint) | `number` | `0` |
| empty-text | Empty-state text (not effective on this end; the contract slot is kept only) | `string` | — |
| aria-label | Accessible name | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| load | Bottom reached (or the immediate post-mount check hits): after the consumer fetches data, update loading/finished/error | — |
| update:error | Written back when the error-state retry entry is tapped (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Description |
| --- | --- |
| default (default) | List item content |
| loading | Loading indicator (defaults to `lh-spinner`) |
| finished | End-of-list indicator (defaults to "No more data" from the locale pack) |
| error | Failure indicator (defaults to "Load failed, tap to retry"; a tap re-emits load) |

## Accessibility

The root node has `aria-role="feed"`; when `aria-label` is not passed, share core's
`getListAria` generates a fallback announcement by state (loading / end of list / failed retry).
