# Skeleton

A content placeholder: when `loading` is true it renders an avatar placeholder + text rows (shimmer animation); otherwise it renders the real content of the default slot.

> Platform differences: skeleton items are not standalone child components — rows are rendered directly inside the container template with modifier classes + inline widths (to reduce the nesting levels of custom components); the `#item` named slot (per-row customization) is not supported on this side; a fixed sequence of text rows is rendered, with the last row automatically shortened to 60%.

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-skeleton></lh-skeleton>
```

## Avatar and row count

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` renders a circular placeholder (a pure CSS element), and `rows` controls the number of text rows; the last row is automatically shortened.

## Skeleton ⇄ real content

```xml
<lh-button size="small" onClick="onToggle">Toggle loading</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>Real content, rendered when loading is false.</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| loading | Whether to show the skeleton (false renders the default slot) | boolean | `true` |
| rows | Number of text rows (the last row is automatically shortened) | number | `3` |
| avatar | Whether to show the avatar placeholder | boolean | `false` |
| animated | Whether to enable the animation (shimmer) | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Real content rendered when `loading` is false |

## Events

The component is purely presentational and emits no events.
