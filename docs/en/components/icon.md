# Icon

Mini-programs do not support `<svg>`, so icons use an **iconfont font** (base64 embedded, self-contained with no font-file dependency).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Before use, import `@lh-ui/alipay/dist/icon/iconfont.acss` in `app.acss` (see the installation docs).

## Size

When `size` is a number it renders as px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Color

Color is applied via an inline `style` (ACSS has no currentColor inheritance semantics, so color cannot be passed through a class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| name | Icon name (from share's `LH_ICON_SVGS_CONST` list) | string | — |
| size | Size (number in px) | number / string | Inherited font size |
| color | Color (a CSS color value) | string | Inherited color |

## Notes

The icon source lives in `@lh-ui/share`'s `src/core/icon/svgs.ts` and is compiled to a base64 ttf by this repo's `build:iconfont`; to add an icon, modify share and rerun the build.
