# MenuItem

A standalone navigation menu item (active / disabled modifiers) that either works with the lh-menu data-driven container or is assembled freely.

> On-platform adaptation: on wxapp the active state is broadcast from the container via parent relations context, and taps bubble up { index, indexPath } via relations; the Alipay-side container is an items data-driven single component (no relations registration surface), so this component is instead an **independent declarative component**: active is issued directly by the consumer (index === the container's active), and a tap directly emits click { index }; the indexPath ancestor chain cannot be collected on-platform and is not delivered.

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">Home</div>
    <div class="lh-menu-item">Orders</div>
    <div class="lh-menu-item lh-menu-item--disabled">User (disabled)</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">Home</lh-menu-item>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Unique identifier (the click callback parameter; an empty string is not clickable) | string | `''` |
| disabled | Disabled | boolean | `false` |
| active | Active state (issued by the consumer when index === the container's active) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onClick | Click | `{ index }` |
