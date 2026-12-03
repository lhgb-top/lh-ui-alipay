# TabPane 标签页面板

常驻渲染的标签页面板（hidden 显隐、保留内部状态），与 lh-tabs 数据驱动容器配合或独立使用。

> 端上适配：wxapp 的 name / label / disabled 经 parent relations 注册到容器，
> 活跃态由容器下发；支付宝端容器为 items 数据驱动单组件（无 relations 注册面），
> 本组件改为**独立声明式组件**：active 由使用方直接下发（按容器 activeName 判断）。

<div class="sim-frame">
  <div class="lh-tab-pane">「面板 A」的内容（active 时可见）</div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tab-pane name="a" label="面板 A" active="{{activeName === 'a'}}">面板 A 内容</lh-tab-pane>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| name | 页签名（唯一标识，与容器 modelValue 匹配） | string | `''` |
| label | 页签头文案 | string | `''` |
| disabled | 禁用（头部项不可点击，由容器承担） | boolean | `false` |
| active | 活跃态（面板可见性） | boolean | `false` |
