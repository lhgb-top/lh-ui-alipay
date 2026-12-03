# Mentions

An @ mention input box: typing @ at the end of the text triggers the candidate panel, and a selection is written back as `prefix + label + space` (provided by both TDesign and Ant Design Mini).

> On-platform adaptation: the cursor position is not readable (the MP input's onInput does not carry the cursor), so the text end is always treated as the cursor (only "typing @ at the end of the text triggers" is supported, same as the uniapp MP branch); the panel is recommended to be positioned inside the component tree with an inline fixed style + SelectorQuery measurement + the share popper pure math;
> keyboard navigation is not wired in (MP has no key events). wxapp's update:model-value event is carried by change on this platform (a hyphenated + colon name cannot be bound in AXML).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Hello @John " readonly />
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Type @ to trigger a mention"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current text (including the @ segments) | string | `''` |
| options | Candidate members (label is written back into the text, value is the machine identifier; can be disabled) | array | `[]` |
| prefix | Trigger character | string | `@` |
| placeholder | Placeholder | string | `''` |
| disabled | Disabled | boolean | `false` |
| multiline | Multi-line (textarea form) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Text change | `{ value }` |
| onSelect | Candidate selected | `{ option }` |
| onVisibleChange | Panel show / hide | `{ visible }` |
