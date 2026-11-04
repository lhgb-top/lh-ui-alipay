# Grid 栅格

24 列制 CSS Grid 栅格：`lh-row` 容器 + `lh-col` 列。

> 端内差异：响应式断点（xs~xl）不开放——小程序无 matchMedia（uniapp 端 MP 亦固定
> 降级 xs）；`gutter` 列间距暂缓（uniapp 端经 provide/inject 下发，小程序无该机制）。

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## 分栏偏移与对齐

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| justify | 主轴排列（start / center / end / space-between / space-around） | string | `start` |
| align | 交叉轴对齐（top / middle / bottom；center 为 middle 兼容别名） | string | `top` |
| wrap | 是否换行 | boolean | `true` |

## Row Slots

| 插槽 | 说明 |
| --- | --- |
| default | 栅格列（lh-col） |

## Col Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| span | 占据列数（24 栅格制，0 = 不占列仅定位） | number | `24` |
| offset | 左侧偏移列数 | number | `0` |
| push | 向右平移列数 | number | `0` |
| pull | 向左平移列数 | number | `0` |

## Col Slots

| 插槽 | 说明 |
| --- | --- |
| default | 列内容 |
