# Pagination

When the data volume is too large, pagination breaks the data into pages. The page-number range (including the ellipsis) and the clamping are all handled by the share core pure functions; the page-size switcher is carried by the Alipay native `<picker mode="selector">`.

> Controlled / uncontrolled dual mode: passing `current` from the outside makes it controlled, syncing the internal value; otherwise the internal value drives the rendering.
> The page-jump input follows an "edit draft + submit once on blur / confirm" flow: an empty string or an invalid number does not jump.
> The prev/next and page-number buttons are self-drawn tappable views; boundary disabling is expressed via tap interception.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">120 records</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## Full features

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size is recommended to be written back in a controlled way by the outside
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| total | Total number of records | number | `0` |
| page-size | Number of records per page | number | `10` |
| current | Current page (1-based; uncontrolled when not passed) | number | — |
| page-sizes | Options for the number of records per page | array | `[10, 20, 30, 40]` |
| show-total | Whether to show the total record count | boolean | `false` |
| show-size-changer | Whether to show the per-page size switcher (picker) | boolean | `false` |
| show-jumper | Whether to show the page-jump input | boolean | `false` |
| simple | Compact mode | boolean | `false` |
| disabled | Whether to disable | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Current page change (v-model channel) | `{ value }` |
| onChange | Current page change | `{ current }` |
| onSizeChange | Per-page size change | `{ size }` |
