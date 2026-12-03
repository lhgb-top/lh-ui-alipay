# Menu 导航菜单

垂直 / 水平导航菜单（TDesign Menu 同类）。

> 端上适配（头注释已登记）：数据驱动 `items`（label / key / disabled / children，替代插槽子组件）；无 hover——垂直内联模式为**手风琴式展开**（share `toggleMenuOpen` 真源驱动，unique-opened 单开），水平 / 折叠模式复用浮层（`.lh-sub-menu__popper` + 内联 fixed 层外拦截层，方位为 CSS 预设近似定位）；整树扁平成行视图（AXML 无递归模板），缩进改行级内联 `padding-left` 补偿；键盘导航不实现（小程序无键盘事件）。share 的 `moveMenuFocus`（DOM tabIndex 外壳，已 @deprecated）弃用不引。

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">工作台 ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">概览</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">分析</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">系统设置</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">退出</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: '工作台', children: [{ key: '1-1', label: '概览' }] },
      { key: '2', label: '系统设置' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 菜单项（key / label / disabled / children） | array | `[]` |
| mode | 模式（vertical / horizontal） | string | `vertical` |
| collapse | 折叠（仅 vertical，窄条 + 浮层子菜单） | boolean | `false` |
| active | 当前激活 key（受控） | string / number | — |
| open-keys | 展开的子菜单 keys（受控；未传自持） | array | — |
| unique-opened | 子菜单互斥展开 | boolean | `false` |
| z-index | 浮层层级（未设置走全局配置） | number | 全局配置 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onSelect | 菜单项点按 | `{ key, item, path }` |
| onOpenChange | 子菜单展开/收起 | `{ openKeys, key, opened }` |
