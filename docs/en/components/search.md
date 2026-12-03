# Search

A search box: a search-semantic shell over input (shape + search key + cancel). Debounced triggering
(multiple inputs within the window are merged into a single `modelValue` write-back); the class names
and the clear-button visibility all consume the pure logic in
`@lh-ui/share/lib/core/search/logic`; the input is a native input
(`confirm-type="search"`, with `onConfirm` mapped to the `search` event).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Enter keywords</span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the Alipay DevTools preview for the real effect</p>

> **Platform difference (registered)**: the search key is carried by the native input's `confirm-type="search"` +
> `onConfirm` (the three web ends use the Enter key); the clear button is likewise hidden in the readonly /
> disabled states (consistent derivation from the pure functions). Custom event binding follows the Alipay
> camelCase convention (`bindInput` / `bindSearch`, etc.).

## Basic usage

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Enter keywords"
  aria-label="Search products"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Square corners and the cancel button

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Cancel" bindCancel="onCancel" />
```

The cancel button is only rendered when a non-empty `cancel-text` is passed (tapping it triggers the `cancel` event).

## Disabled and readonly

```xml
<lh-search model-value="Fixed word" disabled="{{true}}" />
<lh-search model-value="Read-only word" readonly="{{true}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Search keyword (controlled) | `string` | `''` |
| placeholder | Placeholder text | `string` | `''` |
| shape | Shape | `"round" \| "square"` | `'round'` |
| clearable | Show the clear button when there is a value | `boolean` | `true` |
| disabled | Disabled | `boolean` | `false` |
| readonly | Readonly (focusable but not editable) | `boolean` | `false` |
| max-length | Max input length (0 = no truncation) | `number` | `0` |
| cancel-text | Cancel button text (not passed / empty string = not rendered) | `string` | `''` |
| aria-label | Accessible name (falls back to placeholder / value when not passed) | `string` | `''` |

## Events

| Event | Description | detail |
| --- | --- | --- |
| input | Keyword change (written back after debounce merging; v-model path) | `{ value }` |
| search | Search submitted (native input confirm-type=search) | `{ value }` |
| cancel | Cancel button tap | — |
| clear | Clear button tap (an empty string is written back after clearing) | — |
| focus | Focus | — |
| blur | Blur (flushes the pending debounced value before blurring) | — |

## Accessibility

The root node has `aria-role="searchbox"`; when `aria-label` is not passed, it falls back per
`aria-label > placeholder > value`; the clear button carries its own `aria-label="Clear"`.
