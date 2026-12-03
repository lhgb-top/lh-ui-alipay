# Tabs 标签页

分隔内容上具有关联但属于不同类别的数据集合。页签数据走 `items` prop（数据驱动，
替代插槽子组件），面板内容由默认插槽承载、按激活 name 条件渲染。

> 受控语义：切换页签只发 `input` / `tab-change` 事件，由外层回写 `model-value`。
> 键盘导航（方向键 / Home / End / Delete）端上无键盘事件，不实现。

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">用户管理</div>
      <div class="lh-tabs__tab">配置管理</div>
      <div class="lh-tabs__tab">角色管理</div>
    </div>
    <div class="lh-tabs__content">面板内容按 activeName 条件渲染</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">用户管理面板</view>
  <view a:if="{{activeName === 'config'}}">配置管理面板</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: '用户管理' },
      { name: 'config', label: '配置管理' },
      { name: 'role', label: '角色管理', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前激活页签的 name（受控 v-model） | string | — |
| items | 页签数据（name / label / disabled） | array | `[]` |
| type | 外观（line 线条 / card 卡片） | string | `line` |
| closable | 页签是否可关闭 | boolean | `false` |
| addable | 是否显示新增按钮 | boolean | `false` |
| tab-position | 页签位置（top / bottom） | string | `top` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 面板内容（使用方按激活 name 自行条件渲染） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 激活页签变化（v-model 通路） | `{ value }` |
| onTabChange | 激活页签变化 | `{ name }` |
| onTabRemove | 关闭页签 | `{ name }`（被关闭的是激活页签时联动发 input / tab-change） |
| onTabAdd | 点按新增按钮 | — |
