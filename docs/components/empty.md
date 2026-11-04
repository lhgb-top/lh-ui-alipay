# Empty 空状态

空状态占位：图标插画 + 描述 + 操作区。

> 端内差异：默认水墨插画为 svg 形态，小程序不支持 `<svg>`——降级为 iconfont
> 图标插画；自定义插画走 `image` prop。vue3 / uniapp 端的默认插槽插画因小程序
> 无法探测插槽内容而不支持。

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">这里空空如也</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-empty description="这里空空如也"></lh-empty>
```

## 自定义图片与操作区

```xml
<lh-empty image="https://…/empty.png" description="没有找到相关结果">
  <lh-button slot="actions" size="small" type="primary">返回首页</lh-button>
</lh-empty>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| description | 空状态描述文案 | string | — |
| image | 自定义图片 URL（替代默认图标插画） | string | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| actions | 底部操作区（按钮组） |
