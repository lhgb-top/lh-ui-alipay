# Radio

Selection rule (the share `isRadioChecked` is the source of truth): `model-value` equals the item's `value` per `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option A (checked)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option B</span>
    </label>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-radio label="Option A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="Option B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | The value of this item | any | — |
| label | Label text | string | — |
| disabled | Disabled | boolean | `false` |
| model-value | Currently selected value | any | — |
| type | Semantic type (success / warning / error / info / danger) | string | `primary` |

## Slots

| Slot | Description |
| --- | --- |
| default | Custom content beyond the label |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | An item is selected | `{ value }` |
