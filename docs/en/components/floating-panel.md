# FloatingPanel

Floating panel: a fixed bottom-anchored panel that follows the finger on drag from the header (or the content area when enabled), and snaps to the nearest anchor step on release. The source of truth for anchor geometry (percentage conversion / ascending dedup / height clamping / nearest-anchor snapping) lives in share core/floating-panel; the view layer's fixed form and BEM classes come from share styles/floating-panel.

> **Platform difference (registered)**: `update:modelValue` carries a colon plus camelCase, which AXML cannot bind in the `on` + camelCase form (an existing registration in this repo, see the lh-autocomplete / lh-color-picker header notes); the component still triggers `update:modelValue` to honor the six-side event-name contract, and also emits `change` (`detail: { index }`) as an AXML-bindable write-back channel — **consumers on this side are recommended to bind `onChange`**. The viewport height is taken from `my.getSystemInfoSync().windowHeight` (falls back to 667 in non-mini-program environments, affecting only the percentage-anchor conversion basis). When `anchors` is an empty array (the default), it falls back to the share default anchors `[60, '40%']`.

## Basic usage

Controlled usage: bind the current step index to `model-value` and write it back with `onChange`:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>Panel content (default slot)</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // empty array = unset → falls back to the default anchors [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## Custom anchors

Anchors are numeric px values or `'percentage'` strings (converted against the viewport height), deduplicated and sorted ascending internally:

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## Drag and height events

- `heightChange` (`detail: { height }`): height changes while dragging with the finger and on snap release;
- `change` (`detail: { index }`): step change after snap release;
- `update:modelValue`: the controlled write-back emitted together with `change` (not bindable in AXML, see the platform difference registration above).

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## Header slot

The `header` slot renders a handle bar (`__handle`) by default and can be customized:

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">Drag me</view>
  <view>Panel content</view>
</lh-floating-panel>
```

## Content-area dragging and safe area

With `content-draggable=false`, only the header is draggable (the content area keeps native scrolling); with `safe-area-inset-bottom=false`, the bottom safe-area inset is disabled:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## Disabled

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## Accessibility

The root node is `aria-role="region"` + `aria-label`; the accessible name comes from the share `getFloatingPanelAria` fallback semantics ("Floating panel, step i / N").

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| anchors | Snap height array (numeric px or `'percentage'`; an empty array falls back to `[60, '40%']`) | `(number \| string)[]` | `[]` |
| model-value | Current snap step index (controlled) | `number` | `0` |
| content-draggable | Content area draggable (false = header-only dragging) | `boolean` | `true` |
| safe-area-inset-bottom | Bottom safe-area inset | `boolean` | `true` |
| disabled | Disable dragging | `boolean` | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| update:modelValue | Controlled write-back (not bindable in AXML, a registered difference; emitted at the same time as change) | `{ index: number }` |
| change | Step change after snap release (recommended binding) | `{ index: number }` |
| heightChange | Panel height change (drag follow + snap) | `{ height: number }` |

## Slots

| Slot | Description | Default |
| --- | --- | --- |
| default | Panel content | None |
| header | Header drag area | `__handle` handle bar |
