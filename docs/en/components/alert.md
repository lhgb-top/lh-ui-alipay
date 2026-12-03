# Alert

Displays important notice information on a page. Semantic icons are rendered as iconfont glyphs (mini-programs do not support svg).

> `visible` is a controlled prop: tapping the close button only emits the `close` event; whether to hide is decided by the outer layer (the same controlled semantics as dialog).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">Info notice title</div>
      <div class="lh-alert__description">This is a description</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">Plain style</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">Closable</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-alert type="success" title="Success notice" description="Description" show-icon></lh-alert>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| visible | Whether to display (controlled) | boolean | `true` |
| type | Semantic type (info / success / warning / danger) | string | `info` |
| title | Title | string | — |
| description | Secondary text (the default slot also works) | string | — |
| closable | Closable | boolean | `false` |
| show-icon | Whether to show the semantic icon | boolean | `false` |
| plain | Whether to use the light plain style | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Secondary text (choose one of this or the description prop) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClose | Close button tap | — |
