# Result

A result page with a status icon + title + subtitle + extra action area (Ant Design Mini / Vant / TDesign all provide one).

> On-device adaptation: the result icon is carried by an iconfont glyph (MP templates do not support svg), and
> the default status icon is produced by the share getResultIconName; title / sub-title are declarative text
> props, and the default slot carries the extra action area.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">Operation succeeded</div>
    <div class="lh-result__subtitle">Saved to drafts</div>
    <div class="lh-result__extra">Extra action area</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">Operation failed</div>
    <div class="lh-result__subtitle">Network error, please try again later</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-result status="success" title="Operation succeeded" sub-title="Saved">
  <view>The default slot carries the extra action area</view>
</lh-result>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| status | Result status (info / success / warning / error) | string | `info` |
| icon | Custom icon name (iconfont glyph; an empty string = the status default icon) | string | — |
| icon-size | Icon font size (px) | number | `64` |
| title | Title | string | `''` |
| sub-title | Subtitle | string | `''` |
