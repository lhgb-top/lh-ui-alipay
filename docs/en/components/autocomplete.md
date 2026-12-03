# Autocomplete

An autocomplete input box that filters as you type (provided by both Ant Design Mini and TDesign).

> On-platform adaptation: the panel is recommended to be positioned inside the component tree with inline fixed styles (no root-portal, same as this repo's prior overlay precedent) + an in-page transparent overlay; positioning uses SelectorQuery measurement + the share popper pure math (the AGENTS 5.8 overlay contract); on measurement failure the panel stays hidden as a placeholder; on selection the label is written back, and change submits the value (share contract). Keyboard navigation (up/down highlight / Esc / Enter) is not wired in: MP input has no key events. wxapp's update:model-value event is carried by change on this platform (a hyphenated + colon name cannot be bound in AXML).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="Type 北 / 上 to try" readonly />
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Type to filter"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current value (the query string while typing; the selected option's value after selection) | string | `''` |
| options | Options (label for display and input refill, value to submit; can be disabled) | array | `[]` |
| case-sensitive | Case-sensitive filtering | boolean | `false` |
| trim | Trim the query string before filtering | boolean | `true` |
| placeholder | Placeholder | string | `''` |
| disabled | Disabled | boolean | `false` |
| open-on-focus | Expand the suggestion panel on focus | boolean | `true` |
| placement | Dropdown placement | string | `bottom` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Typing / selection write-back | `{ value }` |
| onSelect | Select an option | `{ value, option }` |
| onVisibleChange | Panel visibility | `{ visible }` |
| onFocus | Input focus | `{}` |
