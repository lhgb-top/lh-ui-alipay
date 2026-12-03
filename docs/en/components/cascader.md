# Cascader

A cascading selector: trigger + panel columns (tap to expand the next level) + search results; the panel columns, tags, and echo text are all pre-computed by the logic layer and fed to setData.

> On-device notes: the popup layer is a CSS preset of "outer interception layer + panel absolutely positioned relative to the trigger" (no DOM measurement); `cascading` hover-expansion has no hover semantics on-device, so child levels uniformly use **tap to expand**; multiple columns and search results scroll vertically via scroll-view. Keyboard navigation (arrow keys / Enter / Escape) is not implemented because there are no keyboard events on-device. The placeholder text color uses an inline color (share's `::placeholder` rule is stripped during ACSS sanitization).

<div class="sim-frame">
  <div style="padding: 12px;">
    <div class="lh-cascader lh-cascader--visible" style="position: relative; display: inline-block; min-width: 220px;">
      <div class="lh-cascader__input">
        <span class="lh-cascader__input-inner">Zhejiang / Hangzhou</span>
      </div>
      <span class="lh-iconfont lh-iconfont--arrow-down"></span>
      <div class="lh-cascader-panel" style="position: absolute; top: 100%; left: 0; display: flex; min-width: 420px;">
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Zhejiang</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Jiangsu</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item lh-cascader-panel__item--active">
            <span>Hangzhou</span><span class="lh-iconfont lh-iconfont--arrow-right"></span>
          </div>
          <div class="lh-cascader-panel__item"><span>Ningbo</span></div>
        </div>
        <div class="lh-cascader-panel__column" style="flex: 1; min-width: 0; max-height: 160px; overflow: auto;">
          <div class="lh-cascader-panel__item"><span>West Lake District</span></div>
          <div class="lh-cascader-panel__item"><span>Binjiang District</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-cascader
  options="{{cascaderOptions}}"
  value="{{value}}"
  onInput="onCascaderInput"
  onChange="onCascaderChange"
></lh-cascader>
```

```ts
Page({
  data: {
    value: ['zhejiang', 'hangzhou'],
    cascaderOptions: [
      {
        value: 'zhejiang',
        label: 'Zhejiang',
        children: [
          { value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: 'West Lake District' }] },
          { value: 'ningbo', label: 'Ningbo' },
        ],
      },
      { value: 'jiangsu', label: 'Jiangsu' },
    ],
  },
  onCascaderInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onCascaderChange(event) {
    console.log('change', event.detail?.value, event.detail?.path)
  },
})
```

In single-select mode, tapping an item with children first expands the next level; `input` / `change` are emitted and the panel closes only when a leaf is selected. When `show-all-levels` is false, the trigger echoes only the last level; when `emit-path` is false, the value of `input` / `change` outputs only the leaf value. The `change` callback parameter `path` is the path of the selected node.

## Selecting any level

```xml
<lh-cascader options="{{cascaderOptions}}" check-strictly></lh-cascader>
```

With `check-strictly`, tapping any level selects it directly (no longer expanding first).

## Multiple and collapse-tags

```xml
<lh-cascader options="{{cascaderOptions}}" multiple collapse-tags></lh-cascader>
```

Multiple selection is displayed as tags (`collapse-tags` collapses them to the first one + an `+N` count), and the value of `input` is an array of leaf values.

## Searchable

```xml
<lh-cascader options="{{cascaderOptions}}" filterable></lh-cascader>
```

A search box opens inside the panel (case-insensitive, 50 results by default), and the results join the full path with `separator`.

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| value | Selected value (a path array in single-select, a leaf-value array in multiple; = modelValue of each end) | array | `[]` |
| options | Option data (supports item-config field aliases) | array | `[]` |
| size | Size (falls back to the global config when not passed, then to medium) | string | Global config |
| disabled | Whether disabled | boolean | `false` |
| clearable | Whether clearable | boolean | `true` |
| placeholder | Placeholder text (falls back to the locale package when not passed) | string | Locale package `cascader.placeholder` |
| readonly | Readonly | boolean | `false` |
| show-all-levels | Whether the echo displays all levels | boolean | `true` |
| check-strictly | Parent and child are not linked (any level can be selected) | boolean | `false` |
| emit-path | Whether input / change output the full path | boolean | `true` |
| multiple | Multiple select | boolean | `false` |
| cascading | Hover expansion (no hover on-device; ignored) | boolean | `true` |
| separator | Separator (echo / tag joining) | string | `/` |
| collapse-tags | Collapse tags | boolean | `false` |
| filterable | Searchable | boolean | `false` |
| item-config | Field alias mapping (value / label / children / disabled / leaf) | object | `{}` |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Value sync (v-model semantics; in controlled mode value must be written back) | `{ value }` |
| onChange | Selection / clear | `{ value, path }` (on clear, `path: null`) |
