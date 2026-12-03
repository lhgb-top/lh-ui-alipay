# Layout

A page skeleton container: `lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`.

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">Header</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">Main</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">Footer</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage (top-middle-bottom)

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>Header</lh-header>
  <lh-main>Main</lh-main>
  <lh-footer>Footer</lh-footer>
</lh-layout>
```

## Aside structure

```xml
<lh-layout>
  <lh-aside width="80">Sidebar</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>Header</lh-header>
    <lh-main>Main</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| direction | Arrangement direction (horizontal / vertical; use horizontal + nesting when an Aside is present) | string | `horizontal` |

## Aside Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| width | Aside width (a number is treated as px) | number / string | `300` |
| extra-class | Custom class name (merged into the container class) | string | `''` |

## Header / Main / Footer Props

The three container components share the same set of props; the style rules live in lh-layout's sanitized output and are reused via
`styleIsolation: 'shared'`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| extra-class | Custom class name (merged into the container class) | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Container content (all five components are pure slot containers) |
