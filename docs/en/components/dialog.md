# Dialog

A page-level masked dialog. Scroll-through is intercepted with `catchtouchmove` (mini-programs have no DOM-based solution).

> Mini-programs have no ESC key; `close-on-press-escape` is kept declared (API alignment) but has no effect on-device.

<div class="sim-frame">
  <!-- the mask class is fixed-position; degraded to local absolute positioning inside the simulator -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Notice</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">Are you sure you want to delete this record?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Cancel</button>
        <button class="lh-button lh-button--primary lh-button--small">Confirm</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-button type="primary" onClick="open">Open</lh-button>

<lh-dialog visible="{{visible}}" title="Notice" onClose="onClose">
  <view>Content area</view>
  <view slot="footer">
    <lh-button onClick="onClose">Cancel</lh-button>
    <lh-button type="primary" onClick="onConfirm">Confirm</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show | boolean | `false` |
| title | Title | string | — |
| width | Width (a number is suffixed with px) | number / string | — |
| top | Offset from the top | string | — |
| lock-scroll | Lock scrolling (the mask's catchtouchmove) | boolean | `true` |
| close-on-click-modal | Close on mask tap | boolean | `true` |
| close-on-press-escape | Close on ESC (ignored on-device) | boolean | `true` |
| position | Position (top / center / bottom) | string | `center` |
| z-index | z-index (falls back to the global config `getLhConfig().zIndex` when not set) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Content area |
| footer | Action area (the button row) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClose | Close | `{ reason }` (modalClick / close) |
