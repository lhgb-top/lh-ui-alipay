# Steps

A navigation bar that guides users through a process step by step. Step data goes through the `items` prop (data-driven, replacing slotted child components); the connector line is drawn by a share styles pseudo-element and hidden on the last item via the `--line-last` class.

> For a horizontal wrap, the last item of each row is equal-height estimated (no DOM measurement on-device); vertical has no wrapping.
> Icon rules: custom icon > finish check (✓) > error cross (✕) > index.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Fill in basic info</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Upload qualification materials</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Await manual review</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'Step 1', description: 'Fill in basic info' },
      { title: 'Step 2', description: 'Upload qualification materials' },
      { title: 'Step 3', description: 'Await manual review' },
      { title: 'Step 4', description: 'Complete setup' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| current | Current step index (0-based) | number | `0` |
| direction | Direction (horizontal / vertical) | string | `horizontal` |
| clickable | Whether steps are clickable for navigation | boolean | `false` |
| status | Status overriding all steps (derived from `current` when not provided) | string (wait / process / finish / error) | — |
| items | Step data (title / description / icon) | array | `[]` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Tap on a navigable step (the current channel) | `{ value }` |
| onChange | Tap on a navigable step | `{ index }` |
