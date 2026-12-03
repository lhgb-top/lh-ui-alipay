# Progress 进度条

线性进度条：轨道 + 已填充段 + 百分比文字，颜色 / 状态 / 线宽可配。

> 端上适配：`type="circle"` 走 **canvas 2d 实绘**（底环 + 进度弧，dpr 收敛逻辑坐标；
> 老基础库无 canvas 2d node 时静默跳过）。canvas `strokeStyle` 不解析 `var(--lh-*)`——
> `color` 显式色优先，未设置按 status 取亮色 token fallback 常量，**暗色模式弧色不随
> `.dark` 切换**（需暗色请显式传 color）。`color` 仅接受字符串（AXML 不能绑函数），
> 函数形态与 `format` 自定义文案端上不支持，文字固定走百分比取整。

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

百分比经 share `clampPercent` 钳制到 0-100；`percentage` 达 100 时状态自动推导为 `success`。

## 自定义颜色与状态

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

`color` 字符串优先于状态色；`status` 显式指定时不再走 100 自动 success 推导。

## 线宽与隐藏文字

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| percentage | 进度百分比（0-100，钳制） | number | `0` |
| type | 类型（line / circle，circle 为 canvas 2d 实绘） | string | `line` |
| status | 状态（normal / success / warning / exception；100 自动 success） | string | `normal` |
| color | 进度条颜色（字符串，不支持函数） | string | — |
| stroke-width | 线条宽度（line 形态为高度 px） | number | `6` |
| width | circle 画布宽度（line 形态不消费，保留对齐 API） | number | `126` |
| show-text | 是否展示百分比文字 | boolean | `true` |

## Events

组件为纯展示型，无输出事件。
