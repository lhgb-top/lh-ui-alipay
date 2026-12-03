# DropdownItem 下拉菜单项

独立的下拉菜单项（command / disabled / divided），与 lh-dropdown 数据驱动容器配合或
自由拼装。

> 端上适配：wxapp 的点击经 parent relations 上抛 command 给容器（hideOnClick 时
> 由容器自动关闭）；支付宝端容器为 items 数据驱动单组件（无 relations 注册面），
> 本组件为独立声明式组件：点击只发 click { command }，由使用方自行联动容器。

<div class="sim-frame">
  <div class="lh-dropdown__item">编辑</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">删除</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">分享（禁用）</div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">编辑</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">删除</lh-dropdown-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| command | 指令值（点击时经 click 事件上抛） | string / number | — |
| disabled | 禁用 | boolean | `false` |
| divided | 显示分隔线 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击（禁用时不触发） | `{ command }` |
