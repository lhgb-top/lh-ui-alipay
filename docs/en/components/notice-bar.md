# NoticeBar

A horizontal notice bar: marquee scrolling announcements (`mode="roll"`) or a static display
(`mode="none"`), with a notice icon on the left and a close button; when multiple lines are separated by `\n`, they rotate one at a time.
All scrolling geometry (whether overflowed, duration conversion, the seamless-loop copy count, and the first-play delay)
is pure share functions; on-platform the animation is driven by `setData`-driven
`transform: translateX` frame stepping (mini-program CSS animations cannot be reliably restarted / rotated).

> **Platform difference (registered)**: the scroll offset is orchestrated per the share contract as "enter from the right edge → exit at the left
> edge" (one round's distance = content width + container width, with the duration converted by share's
> `noticeRollDurationMs`), and frame stepping is ≈ 30fps (an on-platform performance trade-off);
> the scrolling text is first written via setData into the copied form of share's `noticeLoopText`
> (the content width is re-measured after the render callback confirms). If any measurement step fails → static display
> (the degradation path must be preserved). The `replay` event is emitted on each loop replay (i.e. the rotation signal for
> multi-line mode); closing is an in-component one-time state (a `close` event + hidden,
> restored when the props change).

## Basic usage

```xml
<lh-notice-bar text="Price adjustment notice: all 水墨-themed components from 20% off, campaign ends at the end of this month."></lh-notice-bar>
```

## Multi-line rotation

Texts separated by `\n` scroll one at a time (after each round's `replay`, it switches to the next line, cycling back to the first):

```xml
<lh-notice-bar text="{{ 'System maintenance notice: tonight 22:00-23:00\nNew components have been released, give them a try' }}"></lh-notice-bar>
```

## Static mode

`mode="none"` does not scroll (overflowed content is truncated by the styles):

```xml
<lh-notice-bar text="Static notice" mode="none"></lh-notice-bar>
```

## Speed and first-play delay

`speed` is the scroll speed (px/s, default 60); `delay` is the first-play delay (ms,
default 1000):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## Left icon and close button

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // Closing is an in-component hide; the display is restored when the props change (e.g. the text is swapped)
  },
})
```

## Manual replay

Call `replay()` via `selectComponent` to reset the rotation and re-measure the orchestration:

```ts
this.selectComponent('#notice').replay()
```

## Accessibility

The root node has `aria-role="region"` + `aria-label` (the currently announced text,
with share's `getNoticeBarAria` as the fallback).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| text | Announcement text (`\n`-separated lines rotate one at a time) | `string` | `''` |
| mode | Announcement mode | `'roll' \| 'none'` | `'roll'` |
| speed | Scroll speed px/s | `number` | `60` |
| delay | First-play delay ms | `number` | `1000` |
| closeable | Close button on the right | `boolean` | `false` |
| left-icon | Left notice icon name | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| close | Close button tap (in-component hide) | — |
| replay | Replay of each loop round (the multi-line rotation signal) | — |

## Methods

| Method | Description |
| --- | --- |
| replay | Manual replay: resets the rotation index and the in-component closed state, and re-measures the orchestration |
