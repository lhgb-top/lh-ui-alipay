# Chart 统计图

统计图（bar 柱状 / line 折线 / pie 饼图 / donut 环图），图例可点击切换系列 / 扇区
显隐，触摸出 tooltip（TDesign / Ant Design Mini 均提供）。

> 端上适配：几何 / 刻度 / 命中检测 / 格式化全部走 share `core/chart` 纯函数；
> canvas 绘制层用 `<canvas type="2d">` 消费同一份几何 path 字符串（解析直绘，
> 不依赖 Path2D——支付宝 canvas 2d 上下文对 Path2D 的支持度未实测，R3）；主题
> 颜色经隐藏探针 view 的 computedStyle 解析 `var(--lh-chart-*)` 令牌（失败回退
> 与令牌同源的色板，探针 API 支持度列 R3 真机验证项）；`wx.nextTick` →
> `setTimeout(0)`；入场动画 requestAnimationFrame 由 canvas 节点驱动（不支持时
> 降级 setTimeout 16ms）；--lh-chart-bar-radius 柱体圆角 v1 不绘制（柱体直角）。

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>营收</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>支出</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      canvas 2d 画布（真机渲染）
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">暂无数据</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 图表类型（bar / line / area / pie / donut） | string | `line` |
| data | 数据（labels 类目标签 + series 数据序列） | object | `{ series: [] }` |
| height | 画布高度（px，宽度跟随容器 100%） | number | `320` |
| animated | 入场动画（canvas rAF 驱动） | boolean | `true` |
| show-legend | 显示图例（可点击切换显隐） | boolean | `true` |
| show-tooltip | 触摸 tooltip | boolean | `true` |
| smooth | line / area：折线平滑（单调三次贝塞尔） | boolean | `false` |
| stack | bar / area：堆叠形态 | boolean | `false` |
| inner-radius | pie：内半径比例（0 实心；donut 缺省 0.6 就低） | number | `0` |
| empty-text | 空数据态文案（空串走语言包 chart.empty） | string | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onSelect | 抬手提交命中数据 | `{ label, seriesName, value, x, y }` |
