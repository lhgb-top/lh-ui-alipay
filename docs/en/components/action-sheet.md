# ActionSheet

A bottom rounded card action menu: a list-form `items` (adjacent entries sharing
the same `group` form one group, disabled, custom color / danger color), an
optional top title, and a bottom cancel button. Visibility is controlled via
`model-value` (same contract as dialog); the overlay is an inline fixed layer
(share styles only paint the panel itself; the overlay belongs to each
platform's overlay system), and the enter/leave animation is carried by the
`--visible` modifier (transform translateY). Grouping, disabled, overlay-close
decisions and class names all go through share core pure functions.

> **Platform difference (registered)**: the colon-bearing event name
> `update:modelValue` cannot be bound in AXML as `on` + capitalized name
> (registered in this repo); the component layer still dispatches
> `triggerEvent('update:modelValue')` to keep the six-platform event-name
> contract intact. **Consumers on this platform are advised to bind
> `onSelect` / `onCancel` and write back `model-value` under control**
> (see the example below); the overlay close only goes through
> `update:modelValue` — when needed, disable `close-on-click-mask` and close
> via the cancel button under control.
> `cancel-text` has three states: not passed = the cancel button is rendered
> (text falls back to locales), empty string = hidden.

## Basic usage

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">Open panel</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Take photo', group: 'capture' },
      { name: 'Choose from album', group: 'capture' },
      { name: 'Delete', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `Selected ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## Title and secondary description

```ts
items: [
  { name: 'Save to local', subname: 'Download the original image to the album' },
]
```

```xml
<lh-action-sheet title="Select an action" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## Grouping

Adjacent entries sharing the same `group` are merged into one group (the
divider between groups is carried by styles); adjacent entries without a
`group` are merged into the same default group.

## Disabled and custom color

`disabled` grays the entry out and makes it non-interactive; `color: 'danger'`
uses the danger color, and any other non-empty color value is applied as an
inline color:

```ts
items: [
  { name: 'Clear history', color: 'danger' },
  { name: 'Export as image', color: '#2B4C7C' },
  { name: 'Available soon', disabled: true },
]
```

## Cancel button

When `cancel-text` is not passed, the cancel button is rendered (the text goes
through locales and can be changed via the language pack); passing an empty
string hides it:

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## Overlay and safe area

`close-on-click-mask` defaults to `true` (an overlay tap closes via
`update:modelValue`); `safe-area-inset-bottom` defaults to `true`. Scroll
penetration is intercepted by `catchTouchMove`.

## Accessibility

The root node carries `aria-role="dialog"` + `aria-label` (the title takes
precedence, otherwise the share fallback label is used).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Visibility (controlled) | `boolean` | `false` |
| items | Action item list | `LhActionSheetItem[]` | `[]` |
| title | Top title | `string` | `''` |
| cancel-text | Cancel button text (empty string hides it) | `string` | `undefined` |
| close-on-click-mask | Close on overlay tap | `boolean` | `true` |
| safe-area-inset-bottom | Bottom safe-area padding | `boolean` | `true` |

### LhActionSheetItem

| Field | Description | Type |
| --- | --- | --- |
| name | Display name | `string` |
| subname | Secondary description (gray second line) | `string` |
| disabled | Disable this entry (grayed out, not clickable) | `boolean` |
| color | Text color (`'danger'` uses the danger color; other values are inline colors) | `string` |
| group | Group key (adjacent entries with the same key form one group) | `string` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:modelValue | Controlled write-back (not bindable in AXML, registered difference) | `{ visible: boolean }` |
| select | Tap an enabled item (recommended to bind: write back to hide + business handling) | `{ index: number, name: string }` |
| cancel | Tap the cancel button | none |
