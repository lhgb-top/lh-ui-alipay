# ConfigProvider

Mini-programs have no provide/inject, so global configuration goes through a **JS module singleton + event emission** (from the same source as share's LhLocale pure event-emitter form).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" wrapper: the .dark class switches the dark tokens along the cascade</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Primary</button>
    <button class="lh-button lh-button--default lh-button--medium">Default</button>
  </div>
  <div class="lh-tag lh-tag--primary">Tag in dark mode</div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect (the theme toggle in the top right lets you compare with light mode)</p>

## JS configuration (recommended)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // global size fallback
      zIndex: 2000,        // overlay z-index baseline
      locale: 'zh-CN',     // locale
      theme: 'cerblue',    // theme preset name
    })
  },
})
```

Read or subscribe to changes from anywhere:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('config changed', next)
})
```

## View wrapper (dark mode)

The dark tokens take effect through the `.dark` class cascade. Wrapping with a single wrapper component switches the light/dark mode of the entire subtree:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Method / Property | Description |
| --- | --- |
| `setLhConfig(patch)` | Merges the config update and notifies listeners |
| `getLhConfig()` | Reads the current config (a read-only view) |
| `onLhConfigChange(fn)` | Subscribes to changes; returns an unsubscribe function |

## ConfigProvider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| mode | Theme mode (light / dark) | string | `light` |

## Slots

| Slot | Description |
| --- | --- |
| default | The wrapped subtree |
