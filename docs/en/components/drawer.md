# Drawer

A masked side / full-edge drawer. Scroll chaining is intercepted with `catchtouchmove`.

> Focus trapping is a DOM concept and meaningless on-device: the `shouldDrawerTrapFocus` contract is kept but ignored.
> When `size` is not set, the share preset width / height is used according to direction.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">Drawer title</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">Right drawer content</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-button onClick="open">Open drawer</lh-button>

<lh-drawer visible="{{visible}}" title="Drawer title" direction="right" onClose="onClose">
  <view>Content</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| title | Title | string | — |
| direction | Direction (right / left / top / bottom) | string | `right` |
| size | Panel size (width/height; numbers get a px unit appended; when unset, the share fallback of 30% is used by direction) | number / string | `30%` |
| mask-closable | Close on mask tap | boolean | `false` |
| show-close | Show the close button in the top-right corner | boolean | `true` |
| lock-scroll | Lock scrolling (catchtouchmove) | boolean | `true` |
| close-on-esc | Close on ESC (ignored on-device) | boolean | `true` |
| z-index | Z-index (falls back to the global config when unset) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Content area |
| footer | Bottom action area |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClose | Close | `{ reason }` (maskClick / close) |
