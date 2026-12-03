# Tabbar

App-level bottom navigation: active item index (controlled `model-value`), icon + text, and badges (numbers above 99 show 99+ / dot). 50px tall, `fixed` to the bottom (z-index 1050, above navbar, below floating-panel and the overlay stack), with safe-area padding enabled by default. Active clamping, badge formatting, class names and accessibility labels go through share core pure functions. Routing is not integrated (per family precedent it only emits events; see the example below for the navigation pattern).

> **Platform difference (registered)**: the `update:modelValue` event name with a colon cannot be bound in AXML in the `on` + camelCase form (an existing registration in this repo); the component still does `triggerEvent('update:modelValue')` to honor the six-end event-name contract, and also emits `select` (`detail: { index }`) as an AXML-bindable equivalent write-back channel — **on this side consumers are recommended to bind `onSelect` to write `model-value` back**.
> Icons go through iconfont semantic classes; the active icon prefers `activeIcon` (falling back to `icon`).

## Basic usage

Controlled usage: bind the active index to `model-value` and write it back with `onSelect`:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Home', icon: 'home', activeIcon: 'home-fill' },
      { text: 'Orders', icon: 'order', badge: 5 },
      { text: 'Messages', icon: 'message', dot: true },
      { text: 'Me', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## Badges and dots

- When `badge` is a number: `>99` shows `99+`, `1-99` shows the number, and `0` / negative values are not rendered;
- When both `badge` and `dot` are passed, `badge` takes precedence; `badge: true` is equivalent to the dot.

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: 'Orders', icon: 'order', badge: 120 },   // shows 99+
  { text: 'Messages', icon: 'message', dot: true },  // dot
  { text: 'Updates', icon: 'star', badge: true },   // dot (badge takes precedence)
]
```

## Disabled items

A `disabled` item is grayed out and its tap emits no event:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: 'Home', icon: 'home' }, { text: 'Campaigns', icon: 'gift', disabled: true }]
```

## Non-fixed and safe area

`fixed`, `placeholder` and `safe-area-inset-bottom` all default to `true`; turn all three off when embedding it in the page flow:

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## Route integration (reference)

tabbar ships no built-in routing. A common pattern: in `onSelect`, jump to the target page by index, and write `model-value` back in the page's `onShow` to keep the active state in sync.

## Accessibility

The root node has `aria-role="tablist"`; each item has `aria-role="tab"` + `aria-selected`, with an accessible name of "{text}, item {n}" (the active item appends "current"; share's `getTabbarItemAria` is the source of truth).

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Active item index (controlled; clamped when out of range, zeroed when not provided) | `number` | `undefined` |
| items | List of tab items | `LhTabbarItem[]` | `[]` |
| fixed | Fixed to the bottom | `boolean` | `true` |
| placeholder | Placeholder when fixed, preventing layout collapse | `boolean` | `true` |
| safe-area-inset-bottom | Bottom safe-area padding | `boolean` | `true` |

### LhTabbarItem

| Field | Description | Type |
| --- | --- | --- |
| text | Tab text | `string` |
| icon | Icon name | `string` |
| activeIcon | Active icon name (falls back to icon when not provided) | `string` |
| dot | Dot indicator (mutually exclusive with badge) | `boolean` |
| badge | Numeric badge (>99 shows 99+; `true` is equivalent to the dot) | `number \| true` |
| disabled | Disables the item | `boolean` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:modelValue | Controlled write-back (not bindable in AXML; registered difference) | `{ index: number }` |
| select | Item switch (the recommended bindable write-back channel) | `{ index: number }` |
