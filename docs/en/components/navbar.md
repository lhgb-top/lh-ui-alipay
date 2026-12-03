# Navbar

An app-level navigation bar: a centered title plus left / right action areas (either text or an icon renders), 44px tall (aligned with the native bloodline's navbar token); `fixed` pins it to the top (z-index 1000, below floating-panel and the overlay stack) plus a placeholder block against collapse. The navigation-existence check, class names, and accessibility labels all go through share core pure functions.

> **Platform difference (registered)**: `placeholder` has the three-state semantics of "follow fixed by default";
> a mini-program Boolean property has no undefined form, so it is declared as an arbitrary type
> (`type: null`): not passed = follows `fixed`; an explicit `false` turns the placeholder off.
> Icons go through iconfont semantic classes (`lh-iconfont lh-iconfont--{{name}}`);
> the screen-reader name of an icon-only left button comes from the share locales' "Back" fallback.
> The events `left-click` / `right-click` are bound in AXML as `onLeftClick` /
> `onRightClick` (hyphenated event names → camelCase binding).

## Basic usage

```xml
<lh-navbar title="Order details" left-text="Back" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## Fixed to top + placeholder

When `fixed` is on, a 44px placeholder block is rendered by default (`placeholder` follows `fixed` when not passed);
it can be explicitly turned off if the layout already includes its own placeholder:

```xml
<lh-navbar title="Home" fixed="{{true}}"></lh-navbar>
<lh-navbar title="Home" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## Right action area

Text and an icon can be shown together:

```xml
<lh-navbar title="Settings" right-text="More" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## Borderless

`bordered` defaults to `true` (a bottom divider); pass `false` to remove it:

```xml
<lh-navbar title="Minimal navbar" bordered="{{false}}"></lh-navbar>
```

## Accessibility

The root node has `aria-role="nav"` + `aria-label` (`title` first, otherwise the share
fallback identifier); the icon-only left button has an additional `aria-label` (`left-text` first,
otherwise the locales' "Back").

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Centered title | `string` | `''` |
| left-text | Left button text (can be shown together with left-icon) | `string` | `''` |
| left-icon | Left icon name | `string` | `''` |
| right-text | Right button text (can be shown together with right-icon) | `string` | `''` |
| right-icon | Right icon name | `string` | `''` |
| bordered | Bottom divider | `boolean` | `true` |
| fixed | Pinned to the top | `boolean` | `false` |
| placeholder | Placeholder against collapse when fixed (not passed = follows fixed) | `boolean` | `undefined` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| left-click | Left area tap (no event emitted when the left area is not rendered) | — |
| right-click | Right area tap (no event emitted when the right area is not rendered) | — |
