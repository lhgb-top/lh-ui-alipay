# ActionSheet 動作面板

底部圓角卡片動作選單：列表型 `items`（相鄰同 group 劃組、停用、
自訂色 / 危險色）、頂部標題、底部取消按鈕。顯隱走受控
`model-value`（同 dialog 口徑），遮罩為內聯 fixed 層（share 樣式只
畫面板本體，遮罩歸各端 overlay 體系），進出動畫由 `--visible` 修飾
（transform translateY）承載。分組、停用、遮罩關閉判定與類別名走
share core 純函式。

> **平台差異（登記）**：`update:modelValue` 帶冒號事件名 AXML 無法以
> `on` + 駝峰形綁定（本倉既有登記），元件層仍
> `triggerEvent('update:modelValue')` 保證六端事件名契約。**本端
> 使用方推薦綁定 `onSelect` / `onCancel` 後受控回寫 `model-value`**
> （範例見下）；遮罩關閉僅走 `update:modelValue`，需要時可關
> `close-on-click-mask` 改由取消按鈕受控關閉。
> `cancel-text` 為三態：未傳 = 渲染取消按鈕（文案取 locales 兜底），
> 空串 = 隱藏。

## 基礎用法

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">打开面板</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '拍照', group: 'capture' },
      { name: '从相册选择', group: 'capture' },
      { name: '删除', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `选择了 ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## 標題與二級說明

```ts
items: [
  { name: '保存到本地', subname: '下载原图到相册' },
]
```

```xml
<lh-action-sheet title="选择操作" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## 分組

相鄰同 `group` 的項劃為一組（組間分隔線由樣式承載）；不傳 `group`
的相鄰項併入同一預設組。

## 停用與自訂色

`disabled` 置灰不可點選；`color: 'danger'` 走危險色，其他非空色值
按內聯色落地：

```ts
items: [
  { name: '清空记录', color: 'danger' },
  { name: '导出为图片', color: '#2B4C7C' },
  { name: '不久后开放', disabled: true },
]
```

## 取消按鈕

`cancel-text` 未傳時渲染取消按鈕（文案走 locales，可改語言包）；
傳空串隱藏：

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## 遮罩與安全區

`close-on-click-mask` 預設 `true`（點選遮罩走 `update:modelValue`
關閉）；`safe-area-inset-bottom` 預設 `true`。捲動穿透由
`catchTouchMove` 攔截。

## 無障礙

根節點 `aria-role="dialog"` + `aria-label`（標題優先，否則 share
兜底標識）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 顯隱（受控） | `boolean` | `false` |
| items | 動作項列表 | `LhActionSheetItem[]` | `[]` |
| title | 頂部標題 | `string` | `''` |
| cancel-text | 取消按鈕文案（空串隱藏） | `string` | `undefined` |
| close-on-click-mask | 點選遮罩關閉 | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全區留白 | `boolean` | `true` |

### LhActionSheetItem

| 欄位 | 說明 | 型別 |
| --- | --- | --- |
| name | 展示名稱 | `string` |
| subname | 二級說明（次行灰字） | `string` |
| disabled | 停用該項（置灰不可點選） | `boolean` |
| color | 文字色（`'danger'` 走危險色；其他值內聯色） | `string` |
| group | 分組 key（相鄰同 key 劃組） | `string` |

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:modelValue | 受控回寫（AXML 不可綁定，登記差異） | `{ visible: boolean }` |
| select | 點選可用項（推薦綁定：回寫隱藏 + 業務處理） | `{ index: number, name: string }` |
| cancel | 點選取消按鈕 | 無 |
