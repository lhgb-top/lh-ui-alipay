# CollapseItem 折疊項目

獨立的摺疊面板項目（頭部 + 箭頭 + 內容區），與 lh-collapse 資料驅動容器搭配或自由拼裝。

> 端上適配：wxapp 的展開態由容器經 relations 下發（applyCollapseContext），點選沿
> relations 上拋 key 由容器統一切換；支付寶端容器為 items 資料驅動單元件（無
> relations 註冊面），本元件改為**獨立宣告式元件**：expanded 由使用方直接下發，
> 點頭部發 toggle { key } 交使用方回寫。高度過渡不接入（a:if 直接開合）。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第一項 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">這是第一項的摺疊內容。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第二項（收起態） <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-collapse-item title="第一项" name="1" expanded="{{expanded}}" onToggle="onToggle">
  折叠内容
</lh-collapse-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（title 插槽的回退文案） | string | `''` |
| disabled | 停用（不可切換） | boolean | `false` |
| name | 唯一鍵（未傳時回退 index 序號） | string / number | — |
| expanded | 展開態（受控，點頭部發 toggle 交使用方回寫） | boolean | `false` |
| index | 序號（name 未傳時作為鍵回退） | number | `-1` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onToggle | 點頭部 | `{ key }` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 面板內容 |
| title | 頭部標題（回退 title prop） |
