# Statistic 统计数值

标题 + 数值的前缀 / 值 / 后缀结构，精度与千分位在 logic 层预计算为字符串（模板做不了）。

> 端上差异：`aria-live="polite"` 值变化播报在小程序 view 上支持度未实测，不写；
> 超大数字走字符串入参（`value` 为 string 时不经 Number 中转，不丢精度）。

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">本月销售额</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">账户余额</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">元</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-statistic title="本月销售额" value="{{92860}}"></lh-statistic>
```

## 精度与千分位

```xml
<lh-statistic title="客单价" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="不分组" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` 经 share `safePrecision` 净化到 [0, 100]；`separator` 置空表示不分组。

## 前缀 / 后缀

```xml
<lh-statistic title="账户余额" value="{{8888}}" prefix="¥" suffix="元"></lh-statistic>
```

## 超大数

```xml
<lh-statistic title="恒星数估计" value="100000000000000000000"></lh-statistic>
```

字符串 value 走 share 的字符串格式化路径，不丢精度。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题（数值上方一行） | string | `''` |
| value | 统计数值（number 或纯数字字符串，字符串承载超大数） | string / number | `0` |
| precision | 小数位数（净化到 [0, 100]） | number | `0` |
| separator | 千位分隔符（空串不分组） | string | `,` |
| prefix | 前缀（如货币符号 ¥） | string | `''` |
| suffix | 后缀（如单位 元） | string | `''` |

## Events

组件为纯展示型，无输出事件。
