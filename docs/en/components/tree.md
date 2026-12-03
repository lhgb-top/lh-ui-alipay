# Tree

A data-driven tree: expanding / selecting / checking are all driven by key sets (`expanded-keys` / `selected-keys` /
`checked-keys`), and check cascading (descendants + ancestor backtracking) is carried by share core pure functions.

> Platform notes: the expand arrow is a ▸ character + an `--expanded` rotation class; the
> checkbox is a pure CSS element
> (the `::after` pseudo-element of `__checkbox` draws the check / the indeterminate dash). Lazy loading (the load
> callback),
> virtual scrolling and keyboard navigation are not supported on-device (properties cannot carry functions / there are
> no keyboard events);
> long lists fall back to `max-height` + scroll-view.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Department A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">R&D team</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">Frontend</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">Backend</span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: 'Department A',
        children: [
          { key: '1-1', label: 'R&D team', children: [{ key: '1-1-1', label: 'Frontend' }] },
          { key: '1-2', label: 'Product team' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

Tapping the node body triggers both expanding and selecting (`expand-on-click-node`
controls the expand part, true by default); tapping the arrow only toggles expanding.
In controlled mode, pass arrays to `expanded-keys` / `selected-keys` /
`checked-keys`; otherwise the component's internal state is used (`default-*` values
are the initial values).

## Checking and check-strictly

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

By default parent and child are linked (the indeterminate state is drawn as a dash
by a CSS pseudo-element); under `check-strictly` each item is an independent
two-state checkbox.

## Scroll container

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

After `max-height` is set, a scroll-view renders vertical scrolling as a fallback for
long lists.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Tree data (key / label / children / disabled / isLeaf?; when isLeaf is absent, leaf state is inferred from the presence of children) | array | `[]` |
| show-checkbox | Whether to show the checkbox | boolean | `false` |
| multiple | Whether multiple selection is enabled (when false, taps are mutually exclusive) | boolean | `false` |
| expand-on-click-node | Whether tapping the node body triggers expanding | boolean | `true` |
| default-expanded-keys | Initial expanded keys (uncontrolled) | array | `[]` |
| expanded-keys | Expanded keys (passing an array makes it controlled) | array | — |
| default-selected-keys | Initial selected keys | array | `[]` |
| selected-keys | Selected keys (passing an array makes it controlled) | array | — |
| default-checked-keys | Initial checked keys | array | `[]` |
| checked-keys | Checked keys (passing an array makes it controlled) | array | — |
| check-strictly | Parent-child decoupled | boolean | `false` |
| disabled | Whole tree disabled | boolean | `false` |
| max-height | Container max height (numbers get a px suffix; setting it enables the scroll-view) | number / string | — |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onExpand | Expand toggle | `{ key, expanded, expandedKeys }` |
| onSelect | Select toggle | `{ key, node, selectedKeys }` |
| onCheck | Check toggle | `{ key, node, checkedKeys }` |
