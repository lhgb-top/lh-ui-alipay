# Avatar 頭像

頭像：圖片、圖示、文字三種形態，載入失敗自動逐級回退。

> 端內差異：圖片走 `<image mode>`，`fit` 的 `scale-down` 無完全等價模式，
> 取語意最接近的 aspectFit（偏離已登記）。

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">水</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">墨</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="水墨"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="水墨"></lh-avatar>
</lh-space>
```

## 尺寸與形狀

```xml
<lh-avatar text="小" size="small"></lh-avatar>
<lh-avatar text="大" size="large"></lh-avatar>
<lh-avatar text="方" shape="square"></lh-avatar>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| src | 圖片地址；為空時依次回退到圖示、文字 | string | — |
| alt | 圖片載入失敗的替代文字，同時作為無障礙名稱 | string | — |
| icon | 圖示名（src 為空或載入失敗時展示） | string | — |
| text | 文字頭像內容（取首字展示） | string | — |
| shape | 形狀（circle / square） | string | `circle` |
| size | 尺寸（mini / small / medium / large / x-large；空串走全域設定兜底） | string | 全域設定或 `medium` |
| fit | 圖片裁剪模式（contain / cover / fill / none / scale-down） | string | `cover` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onError | 圖片載入失敗（元件已自動回退到圖示 / 文字） | — |
