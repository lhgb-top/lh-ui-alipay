# Rate 评分

评分组件。星形 glyph 为 iconfont 字体节点，full / half / empty 三态由 share BEM
颜色类表达。

> value 受控：点按星形后触发 `input` / `change` 事件，由外层回写。
> 半星判定：allowHalf 时按落点相对星形元素中点的位置（createSelectorQuery 测量
> `.lh-rate__star` 节点矩形）决定整数或半星；测量失败回退整星。
> texts[] 逐星文案端上不支持；分值文本走语言包「{n} 星」，可被 score-template 覆盖。

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 星</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## 半星 + 分值文本

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 当前分值（受控） | number | `0` |
| max | 星数上限 | number | `5` |
| allow-half | 是否允许半星 | boolean | `false` |
| readonly | 是否只读 | boolean | `false` |
| disabled | 是否禁用 | boolean | `false` |
| show-text | 是否显示分值文本 | boolean | `false` |
| score-template | 分值文本模板（'{n} 星' 形态） | string | — |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 分值变化（v-model 通路） | `{ value }` |
| onChange | 分值变化 | `{ value }` |
