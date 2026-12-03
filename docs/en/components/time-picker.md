# TimePicker

Used to select a time. The value takes the form of a time **string** formatted by format (e.g. `09:30:00`); two-way conversion goes through share parseTime / formatTime.

> Visibility is controlled: the component itself does not hold `visible`; tapping the
> trigger / the mask / cancel only emits events. There is no native wheel-picker
> semantics on-device: the time columns are presented as tappable lists — tapping a
> column item emits `change` immediately, and `confirm` emits the final value; the
> number of columns is determined by the HH / mm / ss tokens appearing in format.
> share's isRange (time-range selection) and disabled-callback function contracts are
> not exposed on-device; range selection is implemented by combining two
> time-pickers.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Hour</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Minute</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Second</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>取消</span>
          <span>确定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Please select a time"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to show the panel (controlled) | boolean | `false` |
| value | Bound value (a time string formatted by format) | string | — |
| format | Format string (the HH / mm / ss tokens present determine the panel columns) | string | `HH:mm:ss` |
| size | Size (small / medium / large) | string | `medium` |
| disabled | Whether disabled | boolean | `false` |
| clearable | Whether clearable | boolean | `false` |
| placeholder | Placeholder text (falls back to the language pack's 「请选择时间」 when not passed) | string | — |
| hour-step | Hour step | number | `1` |
| minute-step | Minute step | number | `1` |
| second-step | Second step | number | `1` |
| z-index | z-index (falls back to the global config when unset) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Column item tap (instant selection) / clear | `{ value }` |
| onConfirm | Confirm button tap (the panel's current selection) | `{ value }` |
| onClear | Clear button tap | — |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Close (mask / cancel) | `{ reason }` (maskClick / cancel) |
