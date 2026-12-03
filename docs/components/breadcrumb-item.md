# BreadcrumbItem 面包屑项

独立的面包屑导航项（链接 / 文本 + 分隔符 + 折叠省略号），与 lh-breadcrumb 数据驱动
容器配合或独立拼装。

> 端上适配：wxapp 的位置参数（index / isLast / isHidden / ellipsisBefore /
> separator）由容器经 parent relations 下发；支付宝端容器为 items 数据驱动单组件
> （无 relations 注册面），本组件改为**独立声明式 props**。链接跳转发 click 交
> 使用方，to 非空时组件内补发 my.navigateTo；省略号点按发 expand 交使用方回写
> 容器展开态。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">首页</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">订单中心</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">物流详情</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-breadcrumb-item label="订单中心" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="当前页" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| label | 项文案（默认插槽的回退文案） | string | `''` |
| to | 跳转地址（非末项且非空时渲染为链接） | string | `''` |
| separator | 分隔符 | string | `/` |
| index | 项序号（click 回参用） | number | `-1` |
| is-last | 末项（当前页，渲染为文本） | boolean | `true` |
| is-hidden | 折叠时隐藏（a:if 跳过渲染） | boolean | `false` |
| ellipsis-before | 折叠省略号渲染于本项之前 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击链接 | `{ to, index }` |
| onExpand | 点击省略号按钮 | `{}` |
