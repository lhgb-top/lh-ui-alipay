# BreadcrumbItem 麵包屑項目

獨立的麵包屑導覽項（連結 / 文字 + 分隔符 + 摺疊省略號），與 lh-breadcrumb 資料驅動
容器配合或獨立拼裝。

> 端上適配：wxapp 的位置參數（index / isLast / isHidden / ellipsisBefore /
> separator）由容器經 parent relations 下發；支付寶端容器為 items 資料驅動單元件
> （無 relations 註冊面），本元件改為**獨立宣告式 props**。連結跳轉發 click 交
> 使用方，to 非空時元件內補發 my.navigateTo；省略號點選發 expand 交使用方回寫
> 容器展開態。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">首頁</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">訂單中心</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">物流詳情</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-breadcrumb-item label="订单中心" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="当前页" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| label | 項文案（預設插槽的回退文案） | string | `''` |
| to | 跳轉地址（非末項且非空時渲染為連結） | string | `''` |
| separator | 分隔符 | string | `/` |
| index | 項序號（click 回參用） | number | `-1` |
| is-last | 末項（當前頁，渲染為文字） | boolean | `true` |
| is-hidden | 摺疊時隱藏（a:if 跳過渲染） | boolean | `false` |
| ellipsis-before | 摺疊省略號渲染於本項之前 | boolean | `false` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 點選連結 | `{ to, index }` |
| onExpand | 點選省略號按鈕 | `{}` |
