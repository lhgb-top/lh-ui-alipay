# Button 按鈕

常用的操作按鈕，`<button>` 原生標籤保留表單提交與支付寶開放能力。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">主要按鈕</button>
    <button class="lh-button lh-button--success lh-button--medium">成功</button>
    <button class="lh-button lh-button--warning lh-button--medium">警告</button>
    <button class="lh-button lh-button--danger lh-button--medium">危險</button>
    <button class="lh-button lh-button--default lh-button--medium">預設按鈕</button>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-button type="primary">主要按钮</lh-button>
<lh-button type="success">成功</lh-button>
<lh-button type="warning">警告</lh-button>
<lh-button type="danger">危险</lh-button>
```

## 停用與載入中

```xml
<lh-button disabled>禁用</lh-button>
<lh-button loading>加载中</lh-button>
```

## 塊級 / 圓角 / 圓 / 樸素

```xml
<lh-button block>块级按钮</lh-button>
<lh-button round>圆角</lh-button>
<lh-button circle>圆</lh-button>
<lh-button plain>朴素</lh-button>
```

## 支付寶開放能力

`open-type` 透傳給內建 `<button>`（getAuthorize / share 等支付寶開放能力，
與微信端的 getUserInfo / getPhoneNumber 不通用），授權回呼經
`onOpentypeevent` 拿到原始 detail：

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">获取授权</lh-button>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| type | 型別（default / primary / success / warning / danger / info） | string | `default` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全域設定或 `medium` |
| plain | 樸素按鈕 | boolean | `false` |
| block | 塊級版面配置 | boolean | `false` |
| round | 圓角 | boolean | `false` |
| circle | 圓形 | boolean | `false` |
| loading | 載入中 | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| open-type | 支付寶開放能力（透傳內建 button） | string | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 按鈕文案 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onClick | 點選（停用 / 載入中不觸發） | — |
| onOpentypeevent | 支付寶開放能力回呼 | 原生事件 detail |
