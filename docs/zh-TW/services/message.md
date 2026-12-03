# Message 訊息提示

命令式服務。小程式無動態掛載節點，採用**掛載點元件模式**（同 uniapp D-3 決策）：
頁面放一個 `<lh-message-host />`，服務呼叫把訊息推入佇列渲染。

<div class="sim-frame">
  <!-- 容器類別是 fixed 定位，模擬器內降級為常規流式佈局 -->
  <div class="lh-message" style="position: static; transform: none; align-items: flex-start;">
    <div class="lh-message__item lh-message__item--success" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--check" style="color: #5B8C5A;"></span>
      <span class="lh-message__content">儲存成功</span>
    </div>
    <div class="lh-message__item lh-message__item--warning" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--warning" style="color: #C4A35A;"></span>
      <span class="lh-message__content">請注意輸入</span>
    </div>
    <div class="lh-message__item lh-message__item--danger" style="margin-top: 0;">
      <span class="lh-message__icon lh-iconfont lh-iconfont--error" style="color: #B23A3A;"></span>
      <span class="lh-message__content">操作失敗</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 引入掛載點

```xml
<!-- 頁面 axml，放一個即可 -->
<lh-message-host />
```

```json
{
 "usingComponents": {
   "lh-message-host": "@lh-ui/alipay/dist/message/lh-message-host"
 }
}
```

## 服務呼叫

```ts
import { openLhMessage } from '@lh-ui/alipay'

// 完整選項
const close = openLhMessage({ type: 'success', content: '儲存成功', duration: 3000 })

// 快捷方法
openLhMessage.success('儲存成功')
openLhMessage.warning('請注意')
openLhMessage.error('操作失敗')
openLhMessage.info('提示內容')
openLhMessage.danger('危險操作')
openLhMessage.loading('載入中')  // 預設不自動關閉
```

## 常駐訊息（手動關閉）

```ts
openLhMessage({ type: 'info', content: '點 x 關閉', showClose: true, duration: 0 })
```

## Options

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 語意型別（success / warning / error / info / danger / loading） | string | `info` |
| content | 文案 | string | — |
| duration | 自動關閉毫秒數，`0` 不自動關閉 | number | `3000`（loading 為 `0`） |
| showClose | 展示關閉按鈕 | boolean | `false` |
| offset | 距頂偏移 px | number | `20` |
| onClose | 關閉回呼 | () => void | — |

## 行為說明

- 佇列上限 5 條（share `LH_MESSAGE_MAX_DEFAULT`），超限保留最新並觸發被裁剪項的 `onClose`
- 未掛載 host 時服務不報錯，只打開發期 `console.warn`（提示放 host）
- 自動關閉計時由 host 元件託管（頁面銷毀隨元件回收）
