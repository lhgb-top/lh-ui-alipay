# Avatar 头像

头像：图片、图标、文字三种形态，加载失败自动逐级回退。

> 端内差异：图片走 `<image mode>`，`fit` 的 `scale-down` 无完全等价模式，
> 取语义最接近的 aspectFit（偏离已登记）。

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## 尺寸与形状

```xml
<lh-avatar text="小" size="small"></lh-avatar>
<lh-avatar text="大" size="large"></lh-avatar>
<lh-avatar text="方" shape="square"></lh-avatar>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| src | 图片地址；为空时依次回退到图标、文字 | string | — |
| alt | 图片加载失败的替代文本，同时作为无障碍名称 | string | — |
| icon | 图标名（src 为空或加载失败时展示） | string | — |
| text | 文字头像内容（取首字展示） | string | — |
| shape | 形状（circle / square） | string | `circle` |
| size | 尺寸（mini / small / medium / large / x-large；空串走全局配置兜底） | string | 全局配置或 `medium` |
| fit | 图片裁剪模式（contain / cover / fill / none / scale-down） | string | `cover` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onError | 图片加载失败（组件已自动回退到图标 / 文字） | — |
