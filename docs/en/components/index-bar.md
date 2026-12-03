# IndexBar

An address-book-style index bar: an alphabetical index on the right plus grouped anchor positioning. The scroll-spy activation mapping (`resolveActiveIndex`) and the touch mapping (`hitIndexBar`) all consume the pure logic of `@lh-ui/share/lib/core/index-bar/logic`. On this platform the scroll carrier is the component's own self-rendered scroll-view (`scroll-into-view` anchor positioning + `onScroll` driving the scroll-spy; anchor measurement goes through createSelectorQuery in the component scope).

> **Platform difference (registered)**: events on this end are camelCase (onScroll / onSelect / onTap); anchor positioning uniformly uses scroll-into-view; anchor measurement goes through createSelectorQuery (component scope); the three web ends use DOM scrollTo; for wxapp see its own docs.

## Basic usage

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Custom highlight color

```xml
<lh-index-bar index-list="{{['X', 'Y', 'Z']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="X"><lh-index-bar-item>X-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="Y"><lh-index-bar-item>Y-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="Z"><lh-index-bar-item>Z-1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index-list | Index item array (defaults to 26 items A-Z when not passed; an empty array renders no sidebar) | `string[] \| null` | A-Z |
| sticky | Sticky anchor group header (registered: this end keeps the CSS wording) | `boolean` | `true` |
| sticky-offset-top | Sticky offset in px (for the navbar placeholder) | `number` | `0` |
| highlight-color | Active index highlight color (falls back to the indexBar.highlightColor token when not passed) | `string` | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Tap / touch a sidebar index item | `{ index: string }` |

## Slots

| Slot | Description | Callback |
| --- | --- | --- |
| default | Group content (lh-index-bar-group / lh-index-bar-item pairs) | — |
| item | Custom index item rendering | `index` |

## LhIndexBarGroup Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Group index key (aligned with an indexList item, required) | `string` | — |

## LhIndexBarItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| disabled | Disabled (reduced contrast) | `boolean` | `false` |

## Accessibility

The root node has `aria-role="navigation"` + `aria-label="Index bar"`.
