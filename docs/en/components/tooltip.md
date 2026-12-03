# Tooltip

A lightweight text popover whose content goes through the `content` prop. Visibility is fully controlled.

> On-device adaptation: positioning is done with placement preset classes (pure
> CSS); hover triggering and showDelay/hideDelay are mouse semantics and are
> ignored on-device.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Tap me to show the tooltip</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">This is a tooltip text</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tooltip visible="{{visible}}" content="This is a tooltip text" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Tap me to show the tooltip</lh-button>
</lh-tooltip>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| content | Text content | string | — |
| placement | Position (top / bottom / left / right, plus -start/-end) | string | `top` |
| trigger | Trigger method (only click is effective on-device) | string | `click` |
| effect | Theme (dark / light) | string | `dark` |
| max-width | Max width | number / string | — |
| show-delay | Show delay in ms (simplified to take effect immediately on-device; kept for the contract) | number | — |
| hide-delay | Hide delay in ms (simplified to take effect immediately on-device; kept for the contract) | number | — |
| disabled | Disabled | boolean | `false` |
| z-index | z-index (falls back to the global config when unset) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger (content goes through the content prop) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Close | — |
