# Chart

Charts (bar / line / pie / donut); the legend is tappable to toggle the visibility of series / sectors, and touch brings up a tooltip (both TDesign and Ant Design Mini provide this).

> On-device adaptation: geometry / scales / hit detection / formatting all go through the share `core/chart` pure functions;
> the canvas drawing layer uses `<canvas type="2d">` and consumes the same geometry path strings (parsed and drawn directly, with no dependency on Path2D — the support level of Path2D in the Alipay canvas 2d context is untested, R3); theme colors are resolved via the computedStyle of a hidden probe view for the `var(--lh-chart-*)` tokens (on failure it falls back to a palette from the same source as the tokens; the probe API support level is listed as an R3 real-device verification item); `wx.nextTick` →
> `setTimeout(0)`; the entrance animation's requestAnimationFrame is driven by the canvas node (degrades to setTimeout 16ms when unsupported); --lh-chart-bar-radius bar corners are not drawn in v1 (bars are square-cornered).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>Revenue</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>Expenses</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canvas 2d canvas (real-device render)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">No data</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| type | Chart type (bar / line / area / pie / donut) | string | `line` |
| data | Data (category labels in labels + data sequences in series) | object | `{ series: [] }` |
| height | Canvas height (px; the width follows the container at 100%) | number | `320` |
| animated | Entrance animation (canvas rAF driven) | boolean | `true` |
| show-legend | Show the legend (tappable to toggle visibility) | boolean | `true` |
| show-tooltip | Touch tooltip | boolean | `true` |
| smooth | line / area: smooth the polyline (monotone cubic bezier) | boolean | `false` |
| stack | bar / area: stacked form | boolean | `false` |
| inner-radius | pie: inner radius ratio (0 for a solid pie; donut defaults to 0.6, whichever is lower) | number | `0` |
| empty-text | Empty-data state text (an empty string falls back to the locale package's chart.empty) | string | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onSelect | Submit the hit data on touch release | `{ label, seriesName, value, x, y }` |
