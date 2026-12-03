# Form

A form container (lh-form) plus form items (lh-form-item) with data collection, validation, and submission. Mini-programs have no provide/inject: the form's model / rules / label config is actively pushed down to each form-item via relations, and the item's own props of the same name take precedence.

> Validation: `validate()` (invoked via selectComponent) awaits each item in turn, aggregates a "field → error message" object, and concurrently emits a `validate` event; an empty object means everything passed (plus's reject semantics are not adopted). Reset: `resetFields()` does not modify the outer model directly (the controlled data belongs to the consumer) — it triggers resetField on each child node, and the form-item emits a `reset` event carrying the initialValue; the consumer rewrites the model accordingly.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Username</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Please enter a username" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Age</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Please enter your age" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">Agreement</div>
      <div class="lh-form-item__content">The form control is hosted in the default slot</div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="Username" prop="name">
    <lh-input value="{{model.name}}" placeholder="Please enter a username" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="Age" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">Validate</lh-button>
    <lh-button onClick="onReset">Reset</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: 'Please enter a username' },
        { min: 2, max: 8, message: 'Length must be 2 to 8 characters' },
      ],
      age: [{ required: true, message: 'Please enter your age' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // an empty errors object means all fields passed
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model is controlled data, rewritten by the parent
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model | Data model (field values are read by prop path) | object | `{}` |
| rules | Validation rules: { field name: LhFormRule[] } | object | — |
| inline | Inline layout | boolean | `false` |
| label-position | Label position (left / right / top / bottom) | string | `right` |
| label-width | Label width (numbers are px) | string / number | — |
| show-message | Whether to show validation error messages | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | List of lh-form-item |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onValidate | Validation complete | `{ errors }` (field → error message; an empty object means all passed) |
| onReset | Reset complete | — |

## Instance methods (obtained via selectComponent)

| Method | Description | Returns |
| --- | --- | --- |
| validate() | Validate all fields (async, no short-circuiting) | `Promise<Record<string, string>>` |
| validateField(prop) | Validate a single field | `Promise<Record<string, string>>` |
| resetFields() | Reset all fields (triggers resetField on each child node) | — |

## Form.Item

`lh-form-item` is the form-item container: label (required red star) + content (the control is hosted in the default slot) + error message. Without a parent form it falls back to the default config; the item's own rules / labelWidth / labelPosition props take precedence over the form-level push-down.

```xml
<lh-form-item label="Username" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| prop | Field name (supports a.b paths; the value is read by the model path) | string | — |
| label | Label text | string | — |
| rules | Field-level rules (falls back to form-level rules[prop] when not passed) | array | `[]` |
| required | Required (appends a red star; also participates in validation synthesis) | boolean | `false` |
| label-width | Label width (falls back to form-level when not passed) | string / number | — |
| label-position | Label position (falls back to form-level when not passed) | string | — |
| show-message | Whether to show validation error messages (also in effect at form level) | boolean | `true` |
| value | Standalone value (when passed, takes precedence over the form model's prop-path lookup) | any | — |

### Slots

| Slot | Description |
| --- | --- |
| default | Form control |

### Events

| Event | Description | Callback |
| --- | --- | --- |
| onValidate | Field validation complete | `{ prop, error, valid }` |
| onReset | Field reset | `{ prop, initialValue }` |

### LhFormRule structure

| Field | Description |
| --- | --- |
| required | Required |
| message | Error message |
| trigger | Trigger timing flag (blur / change...; core does not interpret it; the UI layer filters by event) |
| type | Built-in type validation (string / number / boolean / array / email / url; empty values are skipped) |
| pattern | Regex validation (only effective for string values) |
| min / max | Numeric lower / upper bound; for strings / arrays it is the length |
| len | Exact length (string / array) |
| validator | Custom validator: returns an error message, async supported (Promise) |
