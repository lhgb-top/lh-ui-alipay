# Layout 版面容器

頁面骨架容器：`lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`。

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">頂欄</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">主區</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">底欄</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法（上-中-下）

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>顶栏</lh-header>
  <lh-main>主区</lh-main>
  <lh-footer>底栏</lh-footer>
</lh-layout>
```

## 側欄結構

```xml
<lh-layout>
  <lh-aside width="80">侧栏</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>顶栏</lh-header>
    <lh-main>主区</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| direction | 排列方向（horizontal / vertical；含 Aside 時用 horizontal + 巢狀） | string | `horizontal` |

## Aside Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| width | 側欄寬度（number 視為 px） | number / string | `300` |
| extra-class | 自訂類別名（併入容器 class） | string | `''` |

## Header / Main / Footer Props

三個容器元件共用同一份 props；樣式規則在 lh-layout 的淨化產物裡，經
`styleIsolation: 'shared'` 重用。

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| extra-class | 自訂類別名（併入容器 class） | string | `''` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 容器內容（五個元件均為純插槽容器） |
