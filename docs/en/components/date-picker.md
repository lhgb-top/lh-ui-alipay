# DatePicker

Used to select a date or a date range. The value takes the form of a **string** formatted according to format (properties cannot carry a Date): single select uses `yyyy-MM-dd`, and range uses `start ~ end`; the two-way conversion goes through share's parseDate / formatDate.

> Visibility is controlled: the component itself does not hold `visible`; tapping the trigger / the mask / cancel only emits events.
> The panel pops up fixed and centered (no popper measurement), and the mask and panel intercept scroll-through with catchTouchMove.
> Year-month navigation, view switching (day → month → year), and the range half-pick are internal states of the component and are not exposed.
> With mode=date, tapping a date emits the value immediately; datetime requires the confirm button (merging the panel's time components).

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">November 2026</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">S</span>
          <span class="lh-date-picker-panel__weekday">M</span>
          <span class="lh-date-picker-panel__weekday">T</span>
          <span class="lh-date-picker-panel__weekday">W</span>
          <span class="lh-date-picker-panel__weekday">T</span>
          <span class="lh-date-picker-panel__weekday">F</span>
          <span class="lh-date-picker-panel__weekday">S</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">Cancel</span>
          <span class="lh-date-picker-panel__btn">Confirm</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Select a date"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Range selection

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

In range mode the value takes the `2026-11-01 ~ 2026-11-05` form; the first tap enters the half-pick highlight, and the second tap normalizes the range (start ≤ end) and emits the value.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether the panel is shown (controlled) | boolean | `false` |
| value | Bound value (a string formatted according to format; range is `start ~ end`) | string | — |
| mode | Selection mode (date / datetime / month / year / range) | string | `date` |
| size | Size (small / medium / large) | string | `medium` |
| disabled | Whether disabled | boolean | `false` |
| clearable | Whether clearable | boolean | `false` |
| placeholder | Placeholder text (falls back to the locale package's "Select a date" when not passed) | string | — |
| format | Format string (tokens yyyy / MM / dd / HH / mm / ss; derived from mode when not passed) | string | — |
| first-day-of-week | First day of the week (0=Sunday … 6=Saturday) | number | `0` |
| min-date | Selectable lower bound (the same format as value) | string | — |
| max-date | Selectable upper bound (the same format as value) | string | — |
| z-index | z-index (falls back to the global config when not set) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Value change (date tap / clear) | `{ value }` |
| onConfirm | Confirm button tap | `{ value }` |
| onClear | Clear button tap | — |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Close (mask / cancel) | `{ reason }` (maskClick / cancel) |
