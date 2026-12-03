# 快速上手

## 一個最小頁面

`pages/index/index.json`：

```json
{
 "navigationBarTitleText": "首頁",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`：

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">點我</lh-button>
</view>
```

`pages/index/index.ts`：

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## 命令式服務（message / loading）

小程式沒有動態掛載節點的能力，命令式服務採用**掛載點元件模式**：在頁面 axml 放置
host 元件即可（少放不會導致報錯，只會觸發開發期 `console.warn`）：

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('儲存成功')
  },
  onSubmit() {
    showLhLoading({ text: '提交中' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / 事件命名對齊

所有元件的 props 與事件命名與 vue3 / react / uniapp 端逐一對齊（契約真源是
`@lh-ui/share` 的 `src/core/<元件>/types.ts`），跨端遷移只需改模板語法。命名約定：

- 屬性一律 **kebab-case**（`label-position`、`show-word-limit`），與小程式模板慣例一致
- 事件一律 **on&lt;Name&gt;**（`onClick`、`onChange`、`onClose`；元件內 `triggerEvent`
  發出，支付寶 AXML 以 `on + 首字母大寫` 綁定）
- 布林屬性遵循小程式寫法（`disabled`、`plain` 直接寫出即為 true）
