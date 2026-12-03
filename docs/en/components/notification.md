# Notification

Globally displayed notification messages. This component is a visible-driven **single notification** (no mount-point service on-platform);
stacking is achieved by the outer layer rendering multiple lh-notification instances.

> Show / hide is controlled: the close button and the auto-close timeout (`duration`) only emit the `close` event; whether it actually
> hides is decided by the outer layer (the same controlled approach as alert / dialog). `duration=0` does not auto-close.
> The position container is fixed-positioned at the four corners (share's isTopPosition / isRightPosition decide the anchored side).
> Accessibility roles: warning / danger → alert, info / success → status (Alipay screen-reader
> support should be verified on a real device).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">System notice</div>
        <div class="lh-notification__content">This is an informational message.</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-button type="primary" data-type="info" onClick="open">Info notification</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'System notice',
    message: 'This is an informational message.',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| type | Semantic type (info / success / warning / danger) | string | `info` |
| title | Title | string | — |
| message | Content text | string | — |
| duration | Auto-close milliseconds (0 means no auto-close) | number | `4500` |
| position | Pop-up position (top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | Whether to show the close button | boolean | `true` |
| stack | Stack queue (a non-empty array enables multi-card mode: multiple cards are rendered in the same container, with offsets via the measurement chain; the close / click event detail carries an index) | array | `[]` |
| z-index | z-index (falls back to the global config when not set) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClose | Close (close button tap / auto-close timeout) | `{ reason }` (closeClick / timeout) |
| onClick | Card tap | — |
