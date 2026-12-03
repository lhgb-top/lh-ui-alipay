# Step 步骤条节点

独立的步骤条节点（圆圈图标 + 标题 / 描述），与 lh-steps 数据驱动容器配合或独立拼装。

> 端上适配：wxapp 的位置参数（index / status / clickable / lineLast）由容器经
> parent relations 下发；支付宝端容器为 items 数据驱动单组件（无 relations 注册面），
> 本组件改为**独立声明式 props**，点击直接发 select 交使用方回写容器 current。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">下单</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">支付</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">发货</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">签收</div></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-step title="支付" description="等待付款" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | string | `''` |
| description | 描述文案 | string | `''` |
| icon | 自定义图标（回退链最高优先；finish ✓ / error ✕ / 序号依次兜底） | string | `''` |
| index | 步骤序号（从 0 起；图标回退与 select 回参用） | number | `-1` |
| status | 步骤状态（wait / process / finish / error） | string | `wait` |
| clickable | 可点击（点击发 select） | boolean | `false` |
| line-last | 行末项（连接线由 --line-last 类摘除） | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onSelect | 点击（clickable 时） | `{ index }` |
