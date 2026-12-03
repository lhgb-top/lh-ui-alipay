# CollapseItem 折叠面板项

独立的折叠面板项（头部 + 箭头 + 内容区），与 lh-collapse 数据驱动容器配合或自由拼装。

> 端上适配：wxapp 的展开态由容器经 relations 下发（applyCollapseContext），点击沿
> relations 上抛 key 由容器统一切换；支付宝端容器为 items 数据驱动单组件（无
> relations 注册面），本组件改为**独立声明式组件**：expanded 由使用方直接下发，
> 点头部发 toggle { key } 交使用方回写。高度过渡不接入（a:if 直接开合）。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第一项 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">这是第一项的折叠内容。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第二项（收起态） <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-collapse-item title="第一项" name="1" expanded="{{expanded}}" onToggle="onToggle">
  折叠内容
</lh-collapse-item>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（title 插槽的回退文案） | string | `''` |
| disabled | 禁用（不可切换） | boolean | `false` |
| name | 唯一键（未传时回退 index 序号） | string / number | — |
| expanded | 展开态（受控，点头部发 toggle 交使用方回写） | boolean | `false` |
| index | 序号（name 未传时作为键回退） | number | `-1` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onToggle | 点头部 | `{ key }` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 面板内容 |
| title | 头部标题（回退 title prop） |
