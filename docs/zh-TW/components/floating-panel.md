# FloatingPanel 懸浮面板

懸浮面板：fixed 底部吸附面板，頭部（或開啟時的內容區）-touch 拖曳
跟手，鬆手吸附最近錨點檔位。錨點幾何（百分比換算 / 升序去重 / 高度
clamp / 最近錨點吸附）真源在 share core/floating-panel，視圖層 fixed
形態與 BEM 類別來自 share styles/floating-panel。

> **平台差異（登記）**：`update:modelValue` 帶冒號 + 駝峰，AXML 無法以
> `on` + 駝峰形綁定（本倉既有登記，見 lh-autocomplete / lh-color-picker
> 頭註解）；元件層仍 `triggerEvent('update:modelValue')` 保證六端事件名
> 契約，並同時拋 `change`（`detail: { index }`）作為 AXML 可綁定的
> 等價回寫通道——**本端使用方推薦綁定 `onChange`**。視區高度取
> `my.getSystemInfoSync().windowHeight`（非小程式環境回退 667，
> 僅影響百分比錨點換算基準）。`anchors` 傳空陣列（預設）時回退
> share 預設錨點 `[60, '40%']`。

## 基礎用法

受控用法：`model-value` 綁定當前檔位下標，`onChange` 回寫：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>面板内容（default 插槽）</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // 空陣列 = 未設定 → 回退預設錨點 [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## 自訂錨點

錨點為數值 px 或 `'百分比'` 字串（按視區高度換算），內部自動升序
去重：

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## 拖曳與高度事件

- `heightChange`（`detail: { height }`）：拖曳跟手與鬆手吸附的高度變化；
- `change`（`detail: { index }`）：鬆手吸附後檔位變化；
- `update:modelValue`：與 `change` 同時拋出的受控回寫（AXML 不可綁定，
  見上方平台差異登記）。

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## 頭部插槽

`header` 插槽預設渲染把手條（`__handle`），可自訂：

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">拖我</view>
  <view>面板内容</view>
</lh-floating-panel>
```

## 內容區拖曳與安全區

`content-draggable=false` 時僅頭部可拖（內容區保留原生捲動）；
`safe-area-inset-bottom=false` 關閉底部安全區留白：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## 停用

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## 無障礙

根節點 `aria-role="region"` + `aria-label`；可達名稱走 share
`getFloatingPanelAria` 兜底語意（「懸浮面板 第 i / N 檔」）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| anchors | 吸附高度陣列（數值 px 或 `'百分比'`；空陣列回退 `[60, '40%']`） | `(number \| string)[]` | `[]` |
| model-value | 當前吸附檔位下標（受控） | `number` | `0` |
| content-draggable | 內容區可拖曳（false 時僅頭部拖曳） | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全區留白 | `boolean` | `true` |
| disabled | 停用拖曳 | `boolean` | `false` |

## 事件

| 事件名 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 受控回寫（AXML 不可綁定，登記差異；與 change 同時機拋出） | `{ index: number }` |
| change | 鬆手吸附後檔位變化（推薦綁定） | `{ index: number }` |
| heightChange | 面板高度變化（拖曳跟手 + 吸附） | `{ height: number }` |

## Slots

| 插槽名 | 說明 | 預設內容 |
| --- | --- | --- |
| default | 面板內容 | 無 |
| header | 頭部拖曳區 | `__handle` 把手條 |
