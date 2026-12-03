# Grid 欄格

24 行制 CSS Grid 欄格：`lh-row` 容器 + `lh-col` 行。

> 端內差異：回應式斷點（xs~xl）不開放——小程式無 matchMedia（uniapp 端 MP 亦固定
> 降級 xs）；`gutter` 行間距暫緩（uniapp 端經 provide / inject 下發，小程式無該機制）。

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## 分欄偏移與對齊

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| justify | 主軸排列（start / center / end / space-between / space-around） | string | `start` |
| align | 交叉軸對齊（top / middle / bottom；center 為 middle 相容別名） | string | `top` |
| wrap | 是否換行 | boolean | `true` |

## Row Slots

| 插槽 | 說明 |
| --- | --- |
| default | 欄格行（lh-col） |

## Col Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| span | 佔據行數（24 欄格制，0 = 不佔行僅定位） | number | `24` |
| offset | 左側偏移行數 | number | `0` |
| push | 向右平移行數 | number | `0` |
| pull | 向左平移行數 | number | `0` |

## Col Slots

| 插槽 | 說明 |
| --- | --- |
| default | 行內容 |
