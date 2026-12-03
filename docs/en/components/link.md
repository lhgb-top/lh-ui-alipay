# Link

A text link with semantic colors and underline variants (provided by both Ant Design Mini and TDesign).

> On-platform adaptation: there is no `<a>` navigation semantics, so taps uniformly go through the click event to the business layer; the hover underline variant does not apply on-platform (no hover semantics) — the always / none variants are applied to the text node as inline styles by the logic layer.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">Default link</div>
    <div class="lh-link lh-link--primary">Primary link</div>
    <div class="lh-link lh-link--success">Success link</div>
    <div class="lh-link lh-link--warning">Warning link</div>
    <div class="lh-link lh-link--danger">Danger link</div>
    <div class="lh-link lh-link--info">Info link</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">Always underlined</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">No underline</div>
    <div class="lh-link lh-link--primary lh-link--disabled">Disabled link</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">View details</lh-link>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Semantic type (default / primary / success / warning / danger / info) | string | `default` |
| underline | Underline variant (always / hover / none; hover renders as none on-platform) | string | `hover` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Click (not triggered while disabled) | `{}` |

## Slots

| Slot | Description |
| --- | --- |
| default | Link text |
| prefix / suffix | Prefix / suffix icon areas |
