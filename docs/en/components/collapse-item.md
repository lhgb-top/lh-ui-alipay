# CollapseItem

A standalone collapse panel item (header + arrow + content area) that pairs with the lh-collapse data-driven container or can be freely composed.

> On-device adaptation: on the wxapp end the expanded state is dispatched by the container via relations (applyCollapseContext), and taps bubble up along relations with the key, which the container switches centrally; on the Alipay end the container is a single items-data-driven component (with no relations registration surface), so this component is made a **standalone declarative component** instead: `expanded` is dispatched directly by the consumer, and tapping the header emits toggle { key } for the consumer to write back. The height transition is not wired up (a:if opens and closes directly).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Item 1 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">This is the collapsed content of item 1.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Item 2 (collapsed) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-collapse-item title="Item 1" name="1" expanded="{{expanded}}" onToggle="onToggle">
  Collapsed content
</lh-collapse-item>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| title | Title (fallback text for the title slot) | string | `''` |
| disabled | Disabled (cannot be toggled) | boolean | `false` |
| name | Unique key (falls back to the index number when not passed) | string / number | — |
| expanded | Expanded state (controlled; tapping the header emits toggle for the consumer to write back) | boolean | `false` |
| index | Index number (used as the key fallback when name is not passed) | number | `-1` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onToggle | Tap the header | `{ key }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Panel content |
| title | Header title (falls back to the title prop) |
