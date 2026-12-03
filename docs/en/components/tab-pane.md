# TabPane

An always-rendered tab pane (shown/hidden via hidden, preserving internal state); pairs with the lh-tabs data-driven container or standalone.

> Platform adaptation: on the wxapp side name / label / disabled are registered to the container via parent relations, and the active state is passed down by the container; on the Alipay side the container is a single data-driven component driven by items (no relations registration surface), so this component is a **standalone declarative component**: `active` is set directly by the consumer (based on the container's activeName).

<div class="sim-frame">
  <div class="lh-tab-pane">Content of "Panel A" (visible when active)</div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tab-pane name="a" label="Panel A" active="{{activeName === 'a'}}">Panel A content</lh-tab-pane>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| name | Pane name (unique identifier, matched against the container's modelValue) | string | `''` |
| label | Tab header text | string | `''` |
| disabled | Disabled (the header item is not clickable; handled by the container) | boolean | `false` |
| active | Active state (pane visibility) | boolean | `false` |
