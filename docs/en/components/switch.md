# Switch

A self-drawn view form (the built-in `<switch>` styles are hard to unify across ends, so it is self-drawn for visual consistency across all ends).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## With text / states

```xml
<lh-switch active-text="On" inactive-text="Off"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| checked | Checked state (controlled) | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| loading | Loading (taps disabled, shows a spinning icon) | boolean | `false` |
| size | Size (mini / small / medium / large / x-large) | string | Global config or `medium` |
| active-text | Text for the on state | string | — |
| inactive-text | Text for the off state | string | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Toggle | `{ checked }` |
