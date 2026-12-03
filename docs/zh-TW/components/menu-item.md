# MenuItem 選單項目

獨立的導覽選單項目（active / disabled 修飾），與 lh-menu 資料驅動容器配合或自由拼裝。

> 端上適配：wxapp 的活躍態由容器經 parent relations 廣播上下文，點選經 relations
> 上拋 { index, indexPath }；支付寶端容器為 items 資料驅動單元件（無 relations 註冊
> 面），本元件改為**獨立宣告式元件**：active 由使用方直接下發（index === 容器
> active），點選直接發 click { index }；indexPath 祖先鏈端上無法收集，不交付。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">首頁</div>
    <div class="lh-menu-item">訂單</div>
    <div class="lh-menu-item lh-menu-item--disabled">使用者（停用）</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">首页</lh-menu-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| index | 唯一識別碼（click 回參；空字串不可點選） | string | `''` |
| disabled | 停用 | boolean | `false` |
| active | 活躍態（index === 容器 active 時由使用方下發） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 點選 | `{ index }` |
