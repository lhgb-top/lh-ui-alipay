# PullRefresh

Pull-to-refresh: a gesture state machine pulling → loosing → loading → success; the state machine and
the text derivation all consume the pure logic in `@lh-ui/share/lib/core/pull-refresh/logic`.

> **Platform difference (registered)**: the scroll-view on this end **has no refresher capability**, so the component degrades
> into a "controlled refresh container" — the consumer sets `model-value=true` in the page-level `onPullDownRefresh`,
> and the component renders the loading header view; after the data is pulled, set it to `false`,
> and it resets after a brief success hint (500ms). uniapp/wxapp map the scroll-view refresher events
> (see each end's docs); the three web ends use touch gestures.

## Basic usage (page-level driven)

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">Item {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** Page-level pull-to-refresh: set refreshing=true once triggered */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // set to false when done; resets automatically after the success hint
      })
    }, 800)
  },
})
```

The page must enable pull-to-refresh in `miniapp/mini.project.json` or in the page `style`
(preview it via "Pull-to-refresh" in the Alipay DevTools). The page-level `onPullDownRefresh` is the
only real trigger source on this end (page-level usage registered).

## Custom head

The `head` named slot replaces the default text hint:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Loading…</text></view>
  <view>Content</view>
</lh-pull-refresh>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Refreshing (controlled: set to true by the page onPullDownRefresh / by the business side) | `boolean` | `false` |
| head-height | Head height / snap height in px | `number` | `50` |
| pulling-text | Pull hint (falls back to the locale's pullRefresh.pulling when not passed) | `string` | `''` |
| loosing-text | Release hint (falls back to the locale's pullRefresh.loosing when not passed; only statically rendered on this end) | `string` | `''` |
| loading-text | Refreshing hint (falls back to the locale's pullRefresh.loading when not passed) | `string` | `''` |
| success-text | Success hint (falls back to the locale's pullRefresh.success when not passed) | `string` | `''` |
| disabled | Disabled (the head is not rendered) | `boolean` | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Page content |
| head | Custom head (rendered in the loading / success states) |

## Accessibility

The root node's `aria-busy` reflects the refreshing state.
