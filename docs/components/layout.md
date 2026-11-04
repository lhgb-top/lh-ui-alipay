# Layout 布局

页面骨架容器：`lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`。

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">顶栏</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">主区</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">底栏</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法（上-中-下）

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>顶栏</lh-header>
  <lh-main>主区</lh-main>
  <lh-footer>底栏</lh-footer>
</lh-layout>
```

## 侧栏结构

```xml
<lh-layout>
  <lh-aside width="80">侧栏</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>顶栏</lh-header>
    <lh-main>主区</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| direction | 排列方向（horizontal / vertical；含 Aside 时用 horizontal + 嵌套） | string | `horizontal` |

## Aside Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| width | 侧栏宽度（number 视为 px） | number / string | `300` |
| extra-class | 自定义类名（并入容器 class） | string | `''` |

## Header / Main / Footer Props

三个容器组件共用同一份 props；样式规则在 lh-layout 的净化产物里，经
`styleIsolation: 'shared'` 复用。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| extra-class | 自定义类名（并入容器 class） | string | `''` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 容器内容（五个组件均为纯插槽容器） |
