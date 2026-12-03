# Tabbar 底部标签栏

应用级底部导航：激活项下标（受控 `model-value`）、图标 + 文案、
角标（数字溢出 99+ / 圆点）。50px 高，`fixed` 底贴（z-index 1050，
高于 navbar，低于 floating-panel 与弹层栈），安全区留白默认开启。
激活钳制、角标格式化、类名与无障碍标签走 share core 纯函数。
不集成路由（按家族先例，只抛事件，导航写法见下方示例）。

> **平台差异（登记）**：`update:modelValue` 带冒号事件名 AXML 无法以
> `on` + 驼峰形绑定（本仓既有登记），组件层仍
> `triggerEvent('update:modelValue')` 保证六端事件名契约，并同时抛
> `select`（`detail: { index }`）作为 AXML 可绑定的等价回写通道——
> **本端使用方推荐绑定 `onSelect` 回写 `model-value`**。
> 图标走 iconfont 语义类，激活态图标优先 `activeIcon`（回退 `icon`）。

## 基础用法

受控用法：`model-value` 绑定激活下标，`onSelect` 回写：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '首页', icon: 'home', activeIcon: 'home-fill' },
      { text: '订单', icon: 'order', badge: 5 },
      { text: '消息', icon: 'message', dot: true },
      { text: '我的', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## 角标与圆点

- `badge` 为数字：`>99` 显示 `99+`，`1-99` 显示数字，`0` / 负数不渲染；
- `badge` 与 `dot` 同传时 `badge` 优先；`badge: true` 等价圆点。

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: '订单', icon: 'order', badge: 120 },   // 显示 99+
  { text: '消息', icon: 'message', dot: true },  // 圆点
  { text: '动态', icon: 'star', badge: true },   // 圆点（badge 优先）
]
```

## 禁用项

`disabled` 置灰且点击不抛事件：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: '首页', icon: 'home' }, { text: '活动', icon: 'gift', disabled: true }]
```

## 非固定与安全区

`fixed` / `placeholder` / `safe-area-inset-bottom` 默认均为 `true`；
内嵌在页面流中时关闭三者：

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## 路由联动（参考）

tabbar 不内置路由，常见用法：`onSelect` 里按下标跳转目标页面，
页面 `onShow` 回写 `model-value` 保持激活态同步。

## 无障碍

根节点 `aria-role="tablist"`；项级 `aria-role="tab"` +
`aria-selected`，可达名称为「{text}，第 {n} 项」（激活项追加「当前」，
share `getTabbarItemAria` 真源）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 激活项下标（受控；越界钳制，未传归零） | `number` | `undefined` |
| items | 标签项列表 | `LhTabbarItem[]` | `[]` |
| fixed | 固定底部 | `boolean` | `true` |
| placeholder | fixed 时占位防塌陷 | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全区留白 | `boolean` | `true` |

### LhTabbarItem

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| text | 标签文案 | `string` |
| icon | 图标名 | `string` |
| activeIcon | 激活态图标名（不传用 icon） | `string` |
| dot | 圆点提示（与 badge 互斥） | `boolean` |
| badge | 数字角标（>99 显示 99+；`true` 等价圆点） | `number \| true` |
| disabled | 禁用该项 | `boolean` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 受控回写（AXML 不可绑定，登记差异） | `{ index: number }` |
| select | 切换项（推荐绑定的回写通道） | `{ index: number }` |
