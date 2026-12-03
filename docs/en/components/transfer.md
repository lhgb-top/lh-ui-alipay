# Transfer

Two-panel checked transfer: a left panel (source) and a right panel (target), each with a search box and a select-all; the buttons in the middle move the checked items.

> Platform notes: the two-column lists scroll vertically inside scroll-views; the
> checkboxes use the native `<checkbox>` (tapping the whole row triggers the
> check); the native checkbox has no indeterminate state, so partial selection is
> only reflected by the count text. Keyboard navigation is not implemented because
> mini-programs have no keyboard events. Panel titles / empty-state text default to
> the language pack and can be overridden with `left-title` / `right-title`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> List 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="Type to search" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Apple</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Grape</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> List 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Banana</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Mango</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'Apple' },
      { key: 2, label: 'Banana' },
      { key: 3, label: 'Grape', disabled: true },
      { key: 4, label: 'Mango' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

Passing an array to `value` makes it controlled (equivalent to modelValue on other
platforms); the `input` event must be written back by the outer layer. When `value`
is not passed, the component's internal state is used. Checking only marks a draft;
tapping the middle buttons performs the transfer and emits `input` / `change`
(`direction` is `left-to-right` / `right-to-left`).

## Custom panel titles and disabled

```xml
<lh-transfer data="{{transferData}}" left-title="Unselected fruits" right-title="Selected fruits"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Key set of the source (left) side; passing an array makes it controlled, otherwise the internal state is used | array | — |
| data | Full data (assigned to the left / right sides by key; an item can be disabled) | array | `[]` |
| left-title | Left panel title (falls back to the language pack when not passed) | string | Language pack `transfer.sourceTitle` |
| right-title | Right panel title (falls back to the language pack when not passed) | string | Language pack `transfer.targetTitle` |
| disabled | Whether disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Value sync (v-model semantics; in controlled mode value must be written back) | `{ value }` |
| onChange | Emitted after a transfer | `{ value, direction }` |
