# Menu

A vertical / horizontal navigation menu (the TDesign Menu equivalent).

> On-platform adaptation (deviation registered): data-driven `items` (label / key / disabled / children, replacing slot-based child components); no hover — the vertical inline mode uses **accordion-style expansion** (driven by the share `toggleMenuOpen` source of truth, unique-opened single-open), while the horizontal / collapsed modes reuse the overlay (`.lh-sub-menu__popper` + an in-page out-of-container interception layer, with placement as a CSS-preset approximation); the whole tree is flattened into row views (AXML has no recursive templates), and indentation is compensated with row-level inline `padding-left`; keyboard navigation is not implemented (mini-programs have no key events). share's `moveMenuFocus` (a DOM tabIndex shell, already @deprecated) is dropped and not referenced.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">Workbench ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">Overview</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">Analytics</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">System settings</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">Log out</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'Workbench', children: [{ key: '1-1', label: 'Overview' }] },
      { key: '2', label: 'System settings' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| items | Menu items (key / label / disabled / children) | array | `[]` |
| mode | Mode (vertical / horizontal) | string | `vertical` |
| collapse | Collapsed (vertical only; a narrow bar + an overlay sub-menu) | boolean | `false` |
| active | Currently active key (controlled) | string / number | — |
| open-keys | Expanded sub-menu keys (controlled; self-managed when not passed) | array | — |
| unique-opened | Sub-menus expand exclusively | boolean | `false` |
| z-index | Overlay z-index (falls back to the global config when not set) | number | Global config |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onSelect | Menu item tap | `{ key, item, path }` |
| onOpenChange | Sub-menu expand / collapse | `{ openKeys, key, opened }` |
