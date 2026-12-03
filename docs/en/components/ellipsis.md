# Ellipsis

Text ellipsis: multi-line CSS `line-clamp` is preferred (the row count is driven by the `--lh-ellipsis-rows` CSS variable), and `position="middle"` uses JS truncation (`truncateMiddle`, identical across all sides). Serves the expand / collapse, middle-ellipsis, and custom action scenarios (single-line plain ellipsis still uses the Text component's ellipsis).

> **Platform difference (registered)**: no platform specialization on this side — the end position uses `-webkit-line-clamp` supported by ACSS, and the middle position uses the `truncateMiddle` JS truncation from share core; all truncation and state computation reuses the share core pure functions.

## Basic usage

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Controlled expansion

Passing the `expanded` prop makes it controlled; the `change` event fires on every action tap, and the consumer can write `expanded` back accordingly:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **Event binding difference (registered)**: Alipay custom component event binding attributes are `onChange` / `onClickaction` (`on` + camelCase event name, rather than the WeChat-style `bind:change`); the payload is read from `e.detail.expanded`.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Text content | `string` | `''` |
| rows | Visible rows when collapsed (>= 1; invalid values are normalized to 1) | `number` | `1` |
| expandable | Render the expand / collapse action | `boolean` | `false` |
| expanded | Expanded state (controlled; managed internally when not passed) | `boolean` | — |
| action-text | Action text (falls back to the i18n ellipsis.expand / collapse when not passed) | `string` | `''` |
| position | Truncation position: end uses CSS line-clamp; middle uses single-line JS truncation | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Accessibility label (defaults to a summary of the first 40 characters of the content when not passed) | `string` | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| change | Expanded state change (on every action tap) | `{ expanded: boolean }` |
| clickaction | Action tap (fires together with change) | `{}` |

## Accessibility

The action is a standalone `text` node (`aria-role="button"`) and `aria-expanded` stays in sync with the expanded state; the root node is `aria-role="text"` + `aria-label`, defaulting to a summary of the first 40 characters of the content.
