# SubMenu 子選單

導覽子選單（標題 + 箭頭 + 縱向內聯面板），與 lh-menu 資料驅動容器配合或自由拼裝。

> 端上適配：wxapp 的上下文（mode / collapse / openeds）由容器經 relations 廣播，
> 分縱向內聯 / 橫向摺疊飛出（root-portal + popper）兩形態；支付寶端容器為 items
> 資料驅動單元件（無 relations 註冊面），本元件只交付**縱向內聯形態**（expanded /
> active 宣告式 props，點標題發 toggle 交使用方回寫）；橫向 / 摺疊態飛出面板由
> 容器 lh-menu 的資料驅動 popper 面板承擔。巢狀 sub-menu 不接入（wxapp 同款暫緩）。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">商品管理 <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">商品列表</div>
          <div class="lh-menu-item">新增商品</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">訂單管理（停用） <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-sub-menu index="goods" title="商品管理" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">商品列表</lh-menu-item>
</lh-sub-menu>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| index | 唯一標識（toggle 回參） | string | `''` |
| title | 標題 | string | `''` |
| disabled | 停用 | boolean | `false` |
| active | 活躍態（下級 item 啟用時由使用方下發） | boolean | `false` |
| expanded | 展開態（受控，點標題發 toggle 交使用方回寫） | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onToggle | 點標題 | `{ index, opened }` |
