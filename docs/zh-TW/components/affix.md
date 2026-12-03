# Affix 固釘

將頁面元素吸附在指定位置（TDesign / Ant Design Mini 的 Sticky 同類元件）。

> 端上雙路徑（頭註解已登記，實測待回填）：僅 `offset-top` 走 **CSS sticky**（`position: sticky; top: Npx` 內聯映射，零測量）；`offset-bottom > 0` 或指定 target 進入**精確模式**——ready 期量佔位 rect 作基準，捲動輸入由使用方回寫 `scroll-top` prop（頁面 onPageScroll / scroll-view onScroll），餵 share `isAffixFixed` 純函式。fixed 脫流後等高佔位用內聯 style（share 無佔位 BEM，禁造 class）。
>
> 限制：元件無法監聽祖先捲動容器，未綁定 `scroll-top` 時精確路徑不生效。

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">吸頂元素</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">吸顶元素</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| offset-top | 距頂偏移（px；僅設定此項走 CSS sticky） | number | `0` |
| offset-bottom | 距底偏移（>0 走精確模式） | number | `0` |
| disabled | 停用吸附 | boolean | `false` |
| scroll-top | 捲動位置回寫（精確模式的捲動輸入，由使用方綁定） | number | `0` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 吸附內容 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onFixedChange | 吸附狀態變化 | `{ fixed }` |
