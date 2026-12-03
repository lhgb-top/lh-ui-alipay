# Descriptions 描述列表

成組展示鍵值資訊的列表（plus / uniapp 同款，三庫小程式端均未提供——本倉差異化項目）。

> 端上適配：`column` 為固定 prop（小程式無媒體 / 容器查詢，plus 的響應式降級不可用，預設 3）；
> `direction` / `size` 契約欄位端上不保留；dl/dt/dd 換成 view + share BEM 類別；
> 行內版面配置為內聯 flex + 百分比 basis，樣式經 styleToString 序列化。

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">使用者資訊</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">使用者名稱</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">手機號</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">居住地</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">杭州</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-descriptions title="用户信息" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: '用户名', value: 'lhgb' },
      { label: '备注', value: '跨列展示', span: 3 },
    ],
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（傳入才渲染標題區） | string | — |
| column | 每列行數（固定值，無響應式降級；非法值兜底為 1） | number | `3` |
| border | 邊框模式 | boolean | `false` |
| items | 條目（label / value / span） | array | `[]` |

## Item 結構

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| label | 標籤 | string |
| value | 內容（number 歸一字串） | string / number |
| span | 佔行數（鉗制到 column，跨行換列） | number |

## Events

元件為純展示型，無輸出事件。
