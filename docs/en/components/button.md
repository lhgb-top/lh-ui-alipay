# Button

A commonly used action button; the native `<button>` tag is retained for form submission and Alipay open capabilities.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">Primary</button>
    <button class="lh-button lh-button--success lh-button--medium">Success</button>
    <button class="lh-button lh-button--warning lh-button--medium">Warning</button>
    <button class="lh-button lh-button--danger lh-button--medium">Danger</button>
    <button class="lh-button lh-button--default lh-button--medium">Default</button>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-button type="primary">Primary</lh-button>
<lh-button type="success">Success</lh-button>
<lh-button type="warning">Warning</lh-button>
<lh-button type="danger">Danger</lh-button>
```

## Disabled and loading

```xml
<lh-button disabled>Disabled</lh-button>
<lh-button loading>Loading</lh-button>
```

## Block / round / circle / plain

```xml
<lh-button block>Block button</lh-button>
<lh-button round>Round</lh-button>
<lh-button circle>Circle</lh-button>
<lh-button plain>Plain</lh-button>
```

## Alipay open capabilities

`open-type` is passed through to the built-in `<button>` (getAuthorize / share and other Alipay open capabilities; not interchangeable with the WeChat side's getUserInfo / getPhoneNumber); the authorization callback is received with the original detail via `onOpentypeevent`:

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">Get authorization</lh-button>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Type (default / primary / success / warning / danger / info) | string | `default` |
| size | Size (mini / small / medium / large / x-large) | string | Global config or `medium` |
| plain | Plain button | boolean | `false` |
| block | Block layout | boolean | `false` |
| round | Rounded corners | boolean | `false` |
| circle | Circle shape | boolean | `false` |
| loading | Loading state | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| open-type | Alipay open capability (passed through to the built-in button) | string | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Button text |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Tap (not triggered while disabled / loading) | — |
| onOpentypeevent | Alipay open capability callback | Native event detail |
