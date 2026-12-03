# Result 结果页

状态图标 + 标题 + 副标题 + 额外操作区的结果页（Ant Design Mini / Vant / TDesign 均提供）。

> 端上适配：结果图标以 iconfont 字形承载（MP 模板不支持 svg），状态默认图标由
> share getResultIconName 产出；title / sub-title 为声明式文案 props，默认插槽
> 承载额外操作区。

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作成功</div>
    <div class="lh-result__subtitle">已保存到草稿箱</div>
    <div class="lh-result__extra">额外操作区</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作失败</div>
    <div class="lh-result__subtitle">网络异常，请稍后重试</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-result status="success" title="操作成功" sub-title="已保存">
  <view>默认插槽承载额外操作区</view>
</lh-result>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| status | 结果状态（info / success / warning / error） | string | `info` |
| icon | 自定义图标名（iconfont 字形；空串 = 状态默认图标） | string | — |
| icon-size | 图标字号（px） | number | `64` |
| title | 标题 | string | `''` |
| sub-title | 副标题 | string | `''` |
