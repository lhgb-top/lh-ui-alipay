# Tabs

Separates data collections that are related in content yet belong to different categories. Tab data goes through the `items` prop (data-driven, replacing slotted child components); panel content is carried by the default slot and conditionally rendered by the active name.

> Controlled semantics: switching a tab only emits the `input` / `tab-change` events, and the outer layer writes `model-value` back.
> Keyboard navigation (arrow keys / Home / End / Delete) is not implemented because mini-programs have no keyboard events.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">User management</div>
      <div class="lh-tabs__tab">Configuration</div>
      <div class="lh-tabs__tab">Roles</div>
    </div>
    <div class="lh-tabs__content">Panel content is conditionally rendered by activeName</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">User management panel</view>
  <view a:if="{{activeName === 'config'}}">Configuration panel</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'User management' },
      { name: 'config', label: 'Configuration' },
      { name: 'role', label: 'Roles', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| model-value | The name of the currently active tab (controlled v-model) | string | — |
| items | Tab data (name / label / disabled) | array | `[]` |
| type | Appearance (line / card) | string | `line` |
| closable | Whether tabs are closable | boolean | `false` |
| addable | Whether to show the add button | boolean | `false` |
| tab-position | Tab position (top / bottom) | string | `top` |

## Slots

| Slot | Description |
| --- | --- |
| default | Panel content (the consumer conditionally renders it by the active name) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onInput | Active tab change (the v-model channel) | `{ value }` |
| onTabChange | Active tab change | `{ name }` |
| onTabRemove | Tab closed | `{ name }` (when the closed tab is the active one, input / tab-change are emitted alongside) |
| onTabAdd | Add button tapped | — |
