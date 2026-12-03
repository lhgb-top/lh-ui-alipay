# SubMenu

A navigation sub-menu (title + arrow + vertical inline panel); pairs with the lh-menu data-driven container or assembles freely.

> Platform adaptation: on the wxapp side the context (mode / collapse / openeds) is broadcast by the container via relations, in two forms — vertical inline and horizontal collapsed fly-out (root-portal + popper); on the Alipay side the container is a single data-driven component driven by items (no relations registration surface), so this component ships only the **vertical inline form** (declarative `expanded` / `active` props; tapping the title emits `toggle` and the consumer writes it back). The horizontal / collapsed fly-out panel is handled by the container lh-menu's data-driven popper panel. Nested sub-menu is not supported (deferred on wxapp as well).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">Product management <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">Product list</div>
          <div class="lh-menu-item">Add product</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">Order management (disabled) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-sub-menu index="goods" title="Product management" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">Product list</lh-menu-item>
</lh-sub-menu>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Unique identifier (the toggle callback payload) | string | `''` |
| title | Title | string | `''` |
| disabled | Disabled | boolean | `false` |
| active | Active state (set by the consumer when a child item is activated) | boolean | `false` |
| expanded | Expanded state (controlled; tapping the title emits toggle and the consumer writes it back) | boolean | `false` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onToggle | Title tap | `{ index, opened }` |
