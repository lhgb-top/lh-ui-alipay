# Calendar

A calendar view supporting three selection modes: single / range / multiple. Values take a **string** form: single → `yyyy-MM-dd`; range → `start ~ end`; multiple → a comma-separated list of dates.

> In the default panel mode the panel is laid out inline (visible defaults to true); in input mode the panel is absolutely positioned below the input box, and its visibility is controlled by `visible`.
> Year/month navigation and range half-selection are internal component state, not exposed externally.
> min-date / max-date define the selectable range (a reversed interval is normalized by share's normalizeCalendarSpan).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">November 2026</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">Today</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">Sun</span>
        <span class="lh-calendar__weekday">Mon</span>
        <span class="lh-calendar__weekday">Tue</span>
        <span class="lh-calendar__weekday">Wed</span>
        <span class="lh-calendar__weekday">Thu</span>
        <span class="lh-calendar__weekday">Fri</span>
        <span class="lh-calendar__weekday">Sat</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## Range selection

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

With range, the value takes the `2026-11-01 ~ 2026-11-05` form; the first tap enters half-selection highlighting, and the second tap emits the normalized value.

## Input mode

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Bound value (string form, see the header contract) | string | — |
| selection | Selection mode (single / range / multiple) | string | `single` |
| min-date | Selectable lower bound (`yyyy-MM-dd`) | string | — |
| max-date | Selectable upper bound (`yyyy-MM-dd`) | string | — |
| first-day-of-week | First day of the week (0=Sunday … 6=Saturday) | number | `0` |
| input-mode | Input-triggered mode | boolean | `false` |
| visible | Whether the panel is visible (controlled in input mode) | boolean | `true` |
| z-index | z-index (used by the input-mode panel; falls back to global config when unset) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Selection result change | `{ value }` |
| onSelect | Tap a date | `{ value, year, month, day }` |
| onVisibleChange | Visibility change (input mode) | `{ visible }` |
