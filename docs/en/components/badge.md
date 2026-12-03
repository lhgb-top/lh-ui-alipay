# Badge

A badge appearing at the top right of content: a number, a dot, or text.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Messages</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Capped</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Dot</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-badge value="12"><lh-button size="small">Messages</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">Capped</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">Dot</lh-button></lh-badge>
<lh-badge content="New"><lh-button size="small">Text</lh-button></lh-badge>
```

## Semantic colors and hiding

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

When the value is 0 the badge is hidden by default; `show-zero` allows it through; `hidden` hides it unconditionally.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Semantic color (default / primary / success / warning / danger / info) | string | `danger` |
| value | Badge value (a number above max displays `max+`; a string is shown as-is) | string / number | `''` |
| size | Size (small / large; empty string is the default) | string | — |
| max | Numeric cap | number | `99` |
| is-dot | Dot shape | boolean | `false` |
| hidden | Hide the badge | boolean | `false` |
| show-zero | Whether to display when the value is 0 | boolean | `false` |
| content | Custom text (takes precedence over value) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | The marked content |
