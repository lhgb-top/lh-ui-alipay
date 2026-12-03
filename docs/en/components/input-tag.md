# InputTag

A tag input with a tag row plus an inline input box (provided by both TDesign and Vant).

> On-platform adaptation: enter maps to the soft keyboard's Done key (onConfirm); comma / space are detected from the trailing character of the input value (MP has no key events); keyboard navigation / backspace tag deletion is not wired in. wxapp's update:model-value event is carried by change on this platform (a hyphenated + colon name cannot be bound in AXML).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">国风</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">水墨</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="Type and press Done" readonly />
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Type and press Done"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | Current tags (controlled: mirrored back when non-empty) | string[] | `[]` |
| trigger | Submit trigger key (enter / comma / space) | string | `enter` |
| placeholder | Placeholder | string | `''` |
| max | Tag limit (non-positive means no limit) | number | `0` |
| allow-duplicate | Allow duplicate tags | boolean | `false` |
| readonly | Read-only (the input box and close buttons are not rendered) | boolean | `false` |
| disabled | Disabled | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Tag change | `{ value }` |
| onAdd | Tag added | `{ tag }` |
| onRemove | Tag removed | `{ tag }` |
