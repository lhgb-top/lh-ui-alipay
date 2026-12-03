# Collapse

A commonly used platform component that collapses/expands a content area (provided by Ant Design Mini / Vant / TDesign alike).

> On-device adaptation: share's Collapse + CollapseItem two-component design (provide/inject) is changed to an **items-data-driven** single component (following the lh-tabs precedent); both controlled (`active-names` is held by the outside, and taps only emit change) and uncontrolled modes are supported.
> The expand animation reuses share's `grid-template-rows 0fr/1fr` (driven by the `--active` class, with no JS height measurement);
> item content supports only plain-text `content`.

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Item 1</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">This is the collapsed content of item 1.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Item 2 (collapsed)</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: 'Item 1', content: 'This is collapsed content.' },
      { name: '2', title: 'Item 2', content: 'Tap to expand.' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| active-names | Expanded items (an array or a single value; passing it makes the component controlled, otherwise it holds the state itself) | string / string[] | — |
| items | Panel items (name / title / content / disabled) | array | `[]` |
| accordion | Accordion mode (only one item expanded at a time) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Expanded state change | `{ activeKeys, name, expanded }` |
