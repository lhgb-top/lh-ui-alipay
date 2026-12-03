# Popconfirm

A lightweight confirmation interaction that avoids interrupting the flow with a dialog. The action buttons reuse lh-button (the share styles only handle the `__actions` layout).

> On-device adaptation: positioning is done via placement preset classes (pure CSS); hover triggering and delays are ignored.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">Delete</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">Are you sure you want to delete this record?</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">Think again</button>
        <button class="lh-button lh-button--primary lh-button--small">Delete</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="Are you sure you want to delete this record?"
  confirm-text="Delete"
  cancel-text="Think again"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">Delete</lh-button>
</lh-popconfirm>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show (controlled) | boolean | `false` |
| type | Tone type (warning / info / danger / success) | string | `warning` |
| title | Title | string | — |
| confirm-text | Confirm button text (falls back to the locale when not set) | string | locale |
| cancel-text | Cancel button text (falls back to the locale when not set) | string | locale |
| confirm-button-type | Confirm button type (primary / default …) | string | `primary` |
| placement | Position | string | `top` |
| trigger | Trigger method (only click is effective on-device) | string | `click` |
| disabled | Disabled | boolean | `false` |
| show-icon | Show the tone icon | boolean | `true` |
| popper-class | Custom class for the floating layer | string | `''` |
| show-after | Show delay in ms (simplified to take effect immediately on-device; kept in the contract) | number | — |
| hide-after | Hide delay in ms (simplified to take effect immediately on-device; kept in the contract) | number | — |
| z-index | z-index (falls back to the global config when not set) | number | Global config |

## Slots

| Slot | Description |
| --- | --- |
| default | Trigger |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onConfirm | Confirm | — |
| onCancel | Cancel | — |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Close | `{ reason }` |
