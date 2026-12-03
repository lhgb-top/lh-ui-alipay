# SubMenu 子菜单

导航子菜单（标题 + 箭头 + 纵向内联面板），与 lh-menu 数据驱动容器配合或自由拼装。

> 端上适配：wxapp 的上下文（mode / collapse / openeds）由容器经 relations 广播，
> 分纵向内联 / 横向折叠飞出（root-portal + popper）两形态；支付宝端容器为 items
> 数据驱动单组件（无 relations 注册面），本组件只交付**纵向内联形态**（expanded /
> active 声明式 props，点标题发 toggle 交使用方回写）；横向 / 折叠态飞出面板由
> 容器 lh-menu 的数据驱动 popper 面板承担。嵌套 sub-menu 不接入（wxapp 同款暂缓）。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">商品管理 <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">商品列表</div>
          <div class="lh-menu-item">新增商品</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">订单管理（禁用） <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-sub-menu index="goods" title="商品管理" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">商品列表</lh-menu-item>
</lh-sub-menu>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| index | 唯一标识（toggle 回参） | string | `''` |
| title | 标题 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| active | 活跃态（下级 item 激活时由使用方下发） | boolean | `false` |
| expanded | 展开态（受控，点标题发 toggle 交使用方回写） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onToggle | 点标题 | `{ index, opened }` |
