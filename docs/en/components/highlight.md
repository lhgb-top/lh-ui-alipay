# Highlight

Text highlighting: splits the content by keywords into alternating plain and hit `segments` (computed in the logic layer — AXML cannot call functions); hit segments are `text` nodes carrying the `lh-highlight__mark` class, and plain segments are bare `text` nodes. Supports multiple keywords, case normalization / sensitivity, content truncation, and custom hit styles (zero visual divergence from the web trio's `<mark>`).

> **Platform difference (registered)**: no platform specialization on this side — splitting / class names / accessibility labels all reuse the share core pure functions `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria`; hit segments are rendered by looping `text` nodes (the web trio uses `<mark>`).

## Basic usage

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## Multiple keywords

`keywords` accepts an array form; when multiple keywords hit at the same position, the longest match wins:

```xml
<lh-highlight content="{{longText}}" keywords="{{['two bloodlines', 'eight repos, one launch']}}" />
```

## Case sensitivity

Case is normalized by default (hit segments output the source text verbatim); with `case-sensitive` enabled, matching is strict:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Custom hit style

`highlight-class` / `highlight-style` are passed through to hit segments (appended after the `lh-highlight__mark` class):

```xml
<lh-highlight
  content="{{longText}}"
  keywords="two bloodlines"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## Content truncation

`max-length` (>0) truncates the content and appends an ellipsis before splitting (the ellipsis position is stable and does not drift with keyword distribution):

```xml
<lh-highlight content="{{longText}}" keywords="eight repos, one launch" max-length="{{20}}" />
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| content | Text content | `string` | `''` |
| keywords | Highlight keywords (string or array) | `string \| string[]` | `[]` |
| case-sensitive | Case-sensitive (normalized matching by default) | `boolean` | `false` |
| highlight-class | Custom class for hit segments (appended to `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Custom inline style for hit segments | `string` | `''` |
| max-length | Maximum content length (>0: truncate, append an ellipsis, then split) | `number` | `null` |
| highlight-label | Accessibility label (defaults to a summary of the first 40 characters of the content when not passed) | `string` | `''` |

## No events

This component is purely presentational and emits no events.

## Accessibility

The root node is `aria-role="text"` + `aria-label`, defaulting to a summary of the first 40 characters of the content; a custom `highlight-label` takes precedence; when nothing hits, `--plain` is appended to the root class (no decoration).
