# SkeletonItem 骨架項目

單視圖骨架佔位塊（text / rect / circle 變體），供按需拼裝骨架場景獨立使用；
成套骨架（行 + 頭像）請用 lh-skeleton。

> 端上適配：樣式沿用 share styles/skeleton（acss 由 build-styles 按 skeleton
> 別名生成，與 lh-skeleton 同源）。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| variant | 佔位塊形狀（text / rect / circle） | string | `text` |
| animated | 是否開啟動畫（shimmer） | boolean | `true` |
