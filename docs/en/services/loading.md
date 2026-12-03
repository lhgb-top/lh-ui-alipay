# Loading overlay

An imperative service: full-screen mask with a spinner. Uses the same **mount-point component pattern** as message.

<div class="sim-frame">
  <!-- .lh-loading is an absolute/fixed mask, degraded to a local block inside the simulator -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">Loading</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Import the mount point

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## Service calls

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: 'Loading' })
setTimeout(() => closeLhLoading(), 1500)

// Without text
showLhLoading()
closeLhLoading()
```

## Options

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| text | Hint text | string | — |
| background | Mask background (CSS color) | string | Theme mask color |
| spinner | Show the spinner icon | boolean | `true` |

## Behavior notes

- Singleton mask: repeated `showLhLoading` calls only update the text / background; they do not stack
- The mask blocks scroll penetration with `catchtouchmove` (lockScroll semantics)
- When no host is mounted, the service does not throw — it only logs a development-time `console.warn`
