# Empty

Empty-state placeholder: icon illustration + description + action area.

> Platform difference: the default ink-painting illustration is an SVG form, and mini-programs do not support `<svg>` — it degrades to an iconfont icon illustration; custom illustrations go through the `image` prop. The default-slot illustration from the vue3 / uniapp sides is unsupported because mini-programs cannot detect slot content.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">Nothing here yet</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-empty description="Nothing here yet"></lh-empty>
```

## Custom image and action area

```xml
<lh-empty image="https://…/empty.png" description="No results found">
  <lh-button slot="actions" size="small" type="primary">Back to home</lh-button>
</lh-empty>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| description | Empty-state description text | string | — |
| image | Custom image URL (replaces the default icon illustration) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| actions | Bottom action area (button group) |
