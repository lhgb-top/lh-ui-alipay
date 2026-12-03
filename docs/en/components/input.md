# Input

An input box with a floating label (the interaction matches the Material 3 floating label, aligned across all ends).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Username</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Enter your username">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Remark</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Disabled state" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input label="Username" placeholder="Enter your username" value="{{value}}" onInput="onInput"></lh-input>
```

Controlled usage: write value back in the `onInput` callback (same semantics as vue3's v-model):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Label position

```xml
<lh-input label="Email" label-position="top"></lh-input>
<lh-input label="Verification code" label-position="left"></lh-input>
```

Supports `float` (default, floating) / `top` / `left` / `right` / `bottom`.

## Word count

```xml
<lh-input label="Remark" maxlength="{{20}}" show-word-limit></lh-input>
```

## Clearable / disabled / password

```xml
<lh-input label="Search" clearable></lh-input>
<lh-input label="Password" password></lh-input>
<lh-input label="Read-only" value="Not editable" disabled></lh-input>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Input value (controlled) | string | `''` |
| type | Native input type (text/number/idcard/digit) | string | `text` |
| size | Size (mini / small / medium / large / x-large) | string | Global config or `medium` |
| label | Label text | string | — |
| label-position | Label position | string | `float` |
| placeholder | Placeholder text | string | — |
| password | Password mode | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `false` |
| show-word-limit | Show the word count | boolean | `false` |
| maxlength | Max length (-1 means unlimited) | number | — |
| minlength | Min length (used for the count display) | number | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Input | `{ value }` |
| onChange | Value change (same as input) | `{ value }` |
| onFocus | Focus | — |
| onBlur | Blur | — |
| onClear | Clear button tap | — |
