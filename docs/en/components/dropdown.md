# Dropdown

A data-driven menu (`items` prop); the trigger is tapped to expand it in a controlled way, and a menu item tap emits the `command` event.

> On-device adaptation: menu positioning uses placement preset classes (pure CSS) with no DOM measurement; the out-of-layer intercept is a structural element (inline fixed positioning) for which share has no corresponding BEM class. Hover triggering and showAfter / hideAfter delays are mouse concepts and are ignored on-device.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Tap to expand the menu</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">New file</div>
      <div class="lh-dropdown__item">Import file</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">Save</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>Tap to expand the menu</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: 'New file', command: 'new' },
      { label: 'Import file', command: 'import' },
      { label: 'Save', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| items | Menu items (label / command / disabled / divided) | array | `[]` |
| placement | Popup position (top / bottom / left / right with -start/-end) | string | `bottom-start` |
| trigger | Trigger method (only click is effective on-device) | string | `click` |
| disabled | Disable the trigger | boolean | `false` |
| hide-on-click | Close after tapping a menu item | boolean | `true` |
| max-height | Maximum menu height | number / string | — |
| popper-class | Custom popup layer class | string | — |
| z-index | Z-index (falls back to the global config when unset) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onVisibleChange | Visibility change | `{ visible }` |
| onCommand | Menu item tap | `{ command, item, index }` |
| onClose | Close | — |
