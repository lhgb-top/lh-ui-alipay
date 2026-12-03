# ColorPicker

A color picker with a trigger + panel (saturation pad / hue / alpha sliders / preset colors / hex-rgb input) (provided by both Ant Design Mini and TDesign).

> On-device adaptation: the panel is positioned inside the component tree with an inline fixed style (no root-portal) + SelectorQuery measurement + share popper pure math (the AGENTS 五.8 floating-layer convention); if measurement fails, the panel is collapsed; dragging uses the three touch events + the measurement cache for conversion (isomorphic with the wxapp / uniapp MP branches); the saturation pad's background is a solid hsl of the current hue (the share styles have no such two-layer gradient rule, and no visuals are patched on-device unilaterally — left for the share side to unify); keyboard fine-tuning is not wired up (MP has no keyboard events). The wxapp's update:model-value event is carried by change on this end (a hyphen + colon cannot be bound in AXML).

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | The current color (a hex / rgb string; an empty string means unselected) | string | `''` |
| format | Output format (hex / rgb) | string | `hex` |
| show-alpha | Alpha slider | boolean | `false` |
| predefine | Preset color palette (an array of hex / rgb strings) | array | `[]` |
| size | Size | string | `medium` |
| disabled | Disabled | boolean | `false` |
| clearable | Clearable | boolean | `false` |
| placeholder | Placeholder | string | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Color change (real-time during dragging / two-step on input / direct swatch tap) | `{ value }` |
| onClear | Clear | `{}` |
| onVisibleChange | Panel visibility | `{ visible }` |
