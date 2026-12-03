# MenuItem 菜单项

独立的导航菜单项（active / disabled 修饰），与 lh-menu 数据驱动容器配合或自由拼装。

> 端上适配：wxapp 的活跃态由容器经 parent relations 广播上下文，点击经 relations
> 上抛 { index, indexPath }；支付宝端容器为 items 数据驱动单组件（无 relations 注册
> 面），本组件改为**独立声明式组件**：active 由使用方直接下发（index === 容器
> active），点击直接发 click { index }；indexPath 祖先链端上无法收集，不交付。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">首页</div>
    <div class="lh-menu-item">订单</div>
    <div class="lh-menu-item lh-menu-item--disabled">用户（禁用）</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">首页</lh-menu-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| index | 唯一标识（click 回参；空串不可点击） | string | `''` |
| disabled | 禁用 | boolean | `false` |
| active | 活跃态（index === 容器 active 时由使用方下发） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击 | `{ index }` |
