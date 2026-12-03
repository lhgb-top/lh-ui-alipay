# Avatar

Avatar: three shapes — image, icon, and text — with automatic step-down fallback on load failure.

> On-platform difference: images go through `<image mode>`; `fit`'s `scale-down` has no fully equivalent mode, so the semantically closest aspectFit is used (deviation registered).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## Size and shape

```xml
<lh-avatar text="Small" size="small"></lh-avatar>
<lh-avatar text="Large" size="large"></lh-avatar>
<lh-avatar text="Square" shape="square"></lh-avatar>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| src | Image URL; when empty it falls back to icon, then text in order | string | — |
| alt | Alt text when the image fails to load, also used as the accessibility name | string | — |
| icon | Icon name (shown when src is empty or the image fails to load) | string | — |
| text | Text avatar content (the first character is displayed) | string | — |
| shape | Shape (circle / square) | string | `circle` |
| size | Size (mini / small / medium / large / x-large; empty string falls back to global config) | string | Global config or `medium` |
| fit | Image crop mode (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onError | Image load failure (the component has already fallen back to icon / text) | — |
