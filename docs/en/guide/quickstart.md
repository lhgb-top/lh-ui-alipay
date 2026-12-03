# Quick Start

## A minimal page

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "Home",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">Click me</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## Imperative services (message / loading)

Mini Programs have no way to dynamically mount nodes, so the imperative services use a **mount-point component pattern**: just place the host components in the page axml (omitting them will not throw; it only triggers a development-time `console.warn`):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('Saved')
  },
  onSubmit() {
    showLhLoading({ text: 'Submitting' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / event naming alignment

The props and event names of every component are aligned one-to-one with the vue3 / react / uniapp editions (the contract source of truth is `@lh-ui/share`'s `src/core/<component>/types.ts`); cross-platform migration only requires changing the template syntax. Naming conventions:

- Attributes are always **kebab-case** (`label-position`, `show-word-limit`), matching Mini Program template conventions
- Events are always **on&lt;Name&gt;** (`onClick`, `onChange`, `onClose`; the component dispatches them via `triggerEvent`, and Alipay AXML binds them as `on` + capitalized first letter)
- Boolean attributes follow the Mini Program style (`disabled`, `plain` — writing them out means true)
