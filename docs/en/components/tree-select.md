# TreeSelect

A tree selector with a trigger plus an embedded lh-tree panel (also provided by TDesign / Ant Design Mini).

> On-device adaptation: share core has no tree-select module; this component is
> isomorphic with the wxapp / uniapp sides (all the pure tree logic is consumed
> inside lh-tree via the core/tree pure functions — this component has zero copies,
> embedding lh-tree through a relative json usingComponents path); the panel is
> positioned with an inline fixed style within the component tree (no
> root-portal) + SelectorQuery measurement + the share popper pure math (the width
> follows the trigger); the panel is controlled by a:if: each time it opens, the tree
> remounts with the current value as the initial default-*-keys (the in-component
> tree is uncontrolled; reopening rebuilds it, which is the echo-back contract).
> In single-select mode, tapping a node selects it and closes the panel; in
> multiple-select mode, checking goes through a checkbox (parent-child cascading).
> The wxapp update:model-value event is carried by change on-device.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">East China / Zhejiang</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="Select a region"
  onChange="onChange"
></lh-tree-select>
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| data | Tree data (key / label / children / disabled) | array | `[]` |
| model-value | Current value (string for single select / string[] for multiple) | string / string[] | `null` |
| multiple | Multiple selection (shows a checkbox; parent-child cascading) | boolean | `false` |
| disabled | Disabled | boolean | `false` |
| placeholder | Placeholder text | string | `''` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | Selection change | `{ value }` |
