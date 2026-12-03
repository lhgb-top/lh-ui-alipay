# Tag

A tag used for marking and selection.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Tag</span>
    <span class="lh-tag lh-tag--success">Success</span>
    <span class="lh-tag lh-tag--warning">Warning</span>
    <span class="lh-tag lh-tag--danger">Danger</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Round</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">Outlined</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tag type="primary">Tag</lh-tag>
<lh-tag type="success">Success</lh-tag>
<lh-tag type="warning">Warning</lh-tag>
<lh-tag type="danger">Danger</lh-tag>
```

## Closable

```xml
<lh-tag closable type="primary" onClose="onClose">Closable</lh-tag>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Type (default / primary / success / warning / danger / info) | string | `default` |
| size | Size | string | Global config or `medium` |
| closable | Closable | boolean | `false` |
| disabled | Disabled (does not trigger close) | boolean | `false` |
| round | Rounded | boolean | `false` |
| hit | Stroked style | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Tag text |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClose | Close button tapped | — |
