# Message

An imperative service. The Mini Program cannot mount nodes dynamically, so it uses the **mount-point component pattern** (same as uniapp's D-3 decision): place one `<lh-message-host />` on the page; service calls push messages into a queue for rendering.

<div class="sim-frame">
  <!-- The container class is fixed-position, degraded to normal flow inside the simulator -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">Saved successfully</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">Please check your input</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">Operation failed</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Import the mount point

```xml
<!-- One per page axml is enough -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## Service calls

```ts
import { openLhMessage } from '@lh-ui/alipay'

// Full options
const close = openLhMessage({ type: 'success', content: 'Saved', duration: 3000 })

// Shorthand methods
openLhMessage.success('Saved')
openLhMessage.warning('Please note')
openLhMessage.error('Operation failed')
openLhMessage.info('Some message')
openLhMessage.danger('Dangerous operation')
openLhMessage.loading('Loading')  // does not auto-close by default
```

## Persistent messages (manual close)

```ts
openLhMessage({ type: 'info', content: 'Click x to close', showClose: true, duration: 0 })
```

## Options

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Semantic type (success / warning / error / info / danger / loading) | string | `info` |
| content | Message text | string | — |
| duration | Auto-close delay in ms; `0` means never | number | `3000` (`0` for loading) |
| showClose | Show the close button | boolean | `false` |
| offset | Offset from the top in px | number | `20` |
| onClose | Close callback | () => void | — |

## Behavior notes

- Queue cap of 5 items (share's `LH_MESSAGE_MAX_DEFAULT`); when exceeded, the newest are kept and the trimmed items fire their `onClose`
- When no host is mounted, the service does not throw — it only logs a development-time `console.warn` (reminding you to place the host)
- The auto-close timer is owned by the host component (reclaimed with the component when the page is destroyed)
