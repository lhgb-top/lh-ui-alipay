# Steps 步骤条

引导用户按照流程完成任务的导航条。步骤数据走 `items` prop（数据驱动，替代插槽
子组件）；连接线由 share 样式伪元素绘制，末项由 `--line-last` 类隐藏。

> 横向折行的行末项为等高估算（端上无 DOM 测量），竖向无折行。
> 图标规则：自定义 icon > finish 勾（✓）> error 叉（✕）> 序号。

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">填写基本信息</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">上传资质材料</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">等待人工审核</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: '第一步', description: '填写基本信息' },
      { title: '第二步', description: '上传资质材料' },
      { title: '第三步', description: '等待人工审核' },
      { title: '第四步', description: '完成开通' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| current | 当前步骤索引（0 起） | number | `0` |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| clickable | 步骤是否可点击导航 | boolean | `false` |
| status | 整体覆盖所有步骤的状态（未传时按 current 派生） | string（wait / process / finish / error） | — |
| items | 步骤数据（title / description / icon） | array | `[]` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 点击可导航步骤（current 通路） | `{ value }` |
| onChange | 点击可导航步骤 | `{ index }` |
