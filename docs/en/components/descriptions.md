# Descriptions

A list that displays grouped key-value information (the same as plus / uniapp; none of the three libraries provide it on the mini-program end — a differentiated item of this repo).

> On-device adaptation: `column` is a fixed prop (mini-programs have no media/container queries, so plus's responsive degradation is unavailable; the default is 3);
> the `direction` / `size` contract fields are not kept on-device; dl/dt/dd are replaced with view + share BEM classes;
> the in-row layout is inline flex with percentage basis, and the styles are serialized via styleToString.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">User information</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Username</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Phone</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Location</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">Hangzhou</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-descriptions title="User information" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Username', value: 'lhgb' },
      { label: 'Remark', value: 'Spans columns', span: 3 },
    ],
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (the title area is rendered only when passed) | string | — |
| column | Columns per row (a fixed value, no responsive degradation; illegal values fall back to 1) | number | `3` |
| border | Bordered mode | boolean | `false` |
| items | Entries (label / value / span) | array | `[]` |

## Item structure

| Field | Description | Type |
| --- | --- | --- |
| label | Label | string |
| value | Content (numbers normalized to strings) | string / number |
| span | Columns occupied (clamped to column, wraps across rows) | number |

## Events

The component is purely presentational and emits no events.
