# Select

A dropdown selector. The option data goes through the `options` prop; the visibility is controlled
(the `visible` prop, same as lh-dropdown): tapping the trigger emits `visible-change`,
and the outside decides the visibility.

> No hover / keyboard semantics on-device: the arrow-key highlight chain is not implemented,
> and tapping an option selects it directly.
> The filterable filter string is internal component state (cleared after a selection).
> There is no DOM measurement or popper runtime: the panel positioning is a scss preset
> (a relatively positioned ancestor + an absolutely positioned dropdown), and the out-of-layer
> interception layer is a structural element. Multiple selection and remote search are not
> supported on-device.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">Shanghai</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">Beijing</div>
        <div class="lh-select__option lh-select__option--selected">Shanghai</div>
        <div class="lh-select__option lh-select__option--disabled">Guangzhou</div>
        <div class="lh-select__option">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="Select a city"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: 'Beijing', value: 'beijing' },
      { label: 'Shanghai', value: 'shanghai' },
      { label: 'Guangzhou', value: 'guangzhou', disabled: true },
      { label: 'Shenzhen', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Current value (one of options[].value; null / no match is treated as unselected) | string / number / boolean | `null` |
| options | Option data (label / value / disabled) | array | `[]` |
| placeholder | Placeholder text (falls back to the locale's "Please select" when not passed) | string | — |
| disabled | Whether disabled | boolean | `false` |
| clearable | Whether clearable | boolean | `false` |
| filterable | Whether filterable (typing inside the trigger filters by label) | boolean | `false` |
| size | Size (small / medium / large) | string | Global config / `medium` |
| visible | Whether the dropdown panel is expanded (controlled) | boolean | `false` |
| popper-class | Custom class for the popover layer | string | — |
| z-index | z-index (falls back to the global config when not set) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | An option is selected | `{ value, option, index }` |
| onClear | Clear button tap | — |
| onVisibleChange | Visibility change | `{ visible }` |
| onClose | Panel close (option tap / mask tap) | — |
