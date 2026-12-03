# Statistic

A title + value structure with a prefix / value / suffix; precision and the thousands separator are pre-computed into a string in the logic layer (templates cannot do this).

> Platform differences: `aria-live="polite"` value-change announcements on mini-program views are untested, so they are not written; very large numbers go in as string arguments (when `value` is a string it bypasses the Number conversion, so no precision is lost).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">Sales this month</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">Account balance</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">yuan</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-statistic title="Sales this month" value="{{92860}}"></lh-statistic>
```

## Precision and thousands separator

```xml
<lh-statistic title="Avg. order value" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="No grouping" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` is sanitized to [0, 100] by share's `safePrecision`; an empty `separator` means no grouping.

## Prefix / suffix

```xml
<lh-statistic title="Account balance" value="{{8888}}" prefix="¥" suffix="yuan"></lh-statistic>
```

## Very large numbers

```xml
<lh-statistic title="Estimated number of stars" value="100000000000000000000"></lh-statistic>
```

A string `value` goes through share's string formatting path, so no precision is lost.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (the row above the value) | string | `''` |
| value | The statistic value (a number or a purely numeric string; strings carry very large numbers) | string / number | `0` |
| precision | Decimal places (sanitized to [0, 100]) | number | `0` |
| separator | Thousands separator (an empty string means no grouping) | string | `,` |
| prefix | Prefix (e.g. the currency symbol ¥) | string | `''` |
| suffix | Suffix (e.g. the unit yuan) | string | `''` |

## Events

The component is purely presentational and emits no events.
