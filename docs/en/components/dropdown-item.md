# DropdownItem

A standalone dropdown menu item (command / disabled / divided), used with the data-driven `lh-dropdown` container or assembled freely.

> On-device adaptation: on the wxapp side a tap bubbles the command up to the container via parent relations (the container auto-closes on hideOnClick); on the Alipay side the container is a single data-driven component built on `items` (no relations registration surface), and this component is a standalone declarative component: a tap only emits `click { command }`, and the consumer links it to the container itself.

<div class="sim-frame">
  <div class="lh-dropdown__item">Edit</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">Delete</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">Share (disabled)</div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">Edit</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">Delete</lh-dropdown-item>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| command | Command value (bubbled up via the click event on tap) | string / number | — |
| disabled | Disabled | boolean | `false` |
| divided | Show a divider | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Tap (not triggered while disabled) | `{ command }` |
