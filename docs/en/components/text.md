# Text

A text component with typography levels / semantic colors / boolean modifiers / ellipsis / copy (also provided by Ant Design Mini / Vant / TDesign).

> On-device adaptation: view has no text-decoration rendering capability, so the
> underline modifier is applied by the logic layer as an inline style on the
> `<text>` content node; copyable uses `copy-text` as the copy content source (an
> MP cannot detect slot text), copying goes through `my.setClipboard`, and on
> success the text briefly switches to 「已复制」.

<div class="sim-frame">
  <div class="lh-text lh-text--h1">h1 heading text</div>
  <div class="lh-text lh-text--h2">h2 heading text</div>
  <div class="lh-text lh-text--p">Body text (p level).</div>
  <div class="lh-text lh-text--caption">Caption text (caption level).</div>
  <div class="lh-text lh-text--secondary">Secondary text</div>
  <div class="lh-text lh-text--success">Success text</div>
  <div class="lh-text lh-text--warning">Warning text</div>
  <div class="lh-text lh-text--danger">Danger text</div>
  <div class="lh-text lh-text--strong">Bold text</div>
  <div class="lh-text lh-text--underline">Underlined text</div>
  <div class="lh-text lh-text--mark">Marked text</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">Disabled text</div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-text level="h2" type="danger">Heading text</lh-text>
<lh-text ellipsis="{{true}}">Single-line truncated text……</lh-text>
<lh-text copyable copy-text="Content to copy" onCopy="onCopy">Copyable text</lh-text>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| level | Typography level (h1~h6 / p / caption) | string | `p` |
| type | Semantic color (default / secondary / success / warning / danger) | string | `default` |
| strong | Bold | boolean | `false` |
| italic | Italic | boolean | `false` |
| underline | Underline | boolean | `false` |
| mark | Highlight mark | boolean | `false` |
| code | Code style | boolean | `false` |
| ellipsis | Ellipsis: true for a single line, a number is the line count | boolean / number | `false` |
| copyable | Copyable (copy-text is the content source) | boolean | `false` |
| copy-label | Copy button text | string | `复制` |
| copy-text | Copy content (the only reliable source on-device) | string | `''` |
| disabled | Disabled (the copy button is not rendered) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onCopy | Copy succeeded | `{ text }` |
