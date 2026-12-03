# Navbar 顶部导航栏

应用级导航语义条：标题居中 + 左右操作区（文字 / 图标任一即渲染），
44px 高（对齐原生血脉 navbar 令牌），`fixed` 固定顶部（z-index 1000，
低于 floating-panel 与弹层栈）+ 占位块防塌陷。导航存在性判定、类名与
无障碍标签走 share core 纯函数。

> **平台差异（登记）**：`placeholder` 为「默认跟随 fixed」三态语义，
> 小程序 Boolean property 无 undefined 形态，故声明为任意类型
> （`type: null`）：未传 = 跟随 `fixed`；显式 `false` 才关闭占位。
> 图标走 iconfont 语义类（`lh-iconfont lh-iconfont--{{name}}`），
> 纯图标左侧按钮的读屏名称走 share locales 的「返回」兜底。
> 事件 `left-click` / `right-click` 在 AXML 中以 `onLeftClick` /
> `onRightClick` 绑定（连字符事件名 → 驼峰绑定）。

## 基础用法

```xml
<lh-navbar title="订单详情" left-text="返回" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## 固定顶部 + 占位

`fixed` 固定后默认渲染 44px 占位块（`placeholder` 未传时跟随 `fixed`）；
布局已自带占位时可显式关闭：

```xml
<lh-navbar title="首页" fixed="{{true}}"></lh-navbar>
<lh-navbar title="首页" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## 右侧操作区

文字与图标可同显：

```xml
<lh-navbar title="设置" right-text="更多" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## 无边框

`bordered` 默认 `true`（底部分隔线），传 `false` 去除：

```xml
<lh-navbar title="纯净导航" bordered="{{false}}"></lh-navbar>
```

## 无障碍

根节点 `aria-role="nav"` + `aria-label`（`title` 优先，否则 share
兜底标识）；纯图标左侧按钮另有 `aria-label`（`left-text` 优先，
否则 locales「返回」）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 中间标题 | `string` | `''` |
| left-text | 左侧按钮文字（与 left-icon 可同显） | `string` | `''` |
| left-icon | 左侧图标名 | `string` | `''` |
| right-text | 右侧按钮文字（与 right-icon 可同显） | `string` | `''` |
| right-icon | 右侧图标名 | `string` | `''` |
| bordered | 底部分隔线 | `boolean` | `true` |
| fixed | 固定顶部 | `boolean` | `false` |
| placeholder | fixed 时占位防塌陷（未传 = 跟随 fixed） | `boolean` | `undefined` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| left-click | 点击左侧区（未渲染左侧区不抛） | 无 |
| right-click | 点击右侧区（未渲染右侧区不抛） | 无 |
