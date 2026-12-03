# Popover

A trigger (default slot) + a popover card (title / content). The display is fully controlled.

> On-device adaptation: positioning is done via placement preset classes (pure CSS), with no DOM measurement;
> hover/focus triggering and delays are mouse semantics and are ignored on-device.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Tap to show the popover</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">Popover title</div>
      <div class="lh-popover__content" style="font-size: 13px;">This is the popover content</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-popover visible="{{visible}}" title="Popover title" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Tap to show the popover</lh-button>
  <view>Popover content (default slot)</view>
</lh-popover>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| placement | Position (top / bottom / left / right and -start/-end) | string | `top` |
| trigger | Trigger method (only click is effective on-device) | string | `click` |
| title | Title | string | — |
| width | Width | number / string | — |
| disabled | Disabled | boolean | `false` |
| arrow | Show the arrow | boolean | `true` |
| popper-class | Custom class for the popover layer | string | — |
| show-after | Show delay in ms (simplified to take effect immediately on-device; kept in the contract) | number | — |
| hide-after | Hide delay in ms (simplified to take effect immediately on-device; kept in the contract) | number | — |
| z-index | z-index (falls back to the global config when not set) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger and popover content (the default slot content is rendered in both places, with title taking precedence as the title) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Close | — |
