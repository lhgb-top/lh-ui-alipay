# Button 按钮

常用的操作按钮，`<button>` 原生标签保留表单提交与支付宝开放能力。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">主要按钮</button>
    <button class="lh-button lh-button--success lh-button--medium">成功</button>
    <button class="lh-button lh-button--warning lh-button--medium">警告</button>
    <button class="lh-button lh-button--danger lh-button--medium">危险</button>
    <button class="lh-button lh-button--default lh-button--medium">默认按钮</button>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-button type="primary">主要按钮</lh-button>
<lh-button type="success">成功</lh-button>
<lh-button type="warning">警告</lh-button>
<lh-button type="danger">危险</lh-button>
```

## 禁用与加载中

```xml
<lh-button disabled>禁用</lh-button>
<lh-button loading>加载中</lh-button>
```

## 块级 / 圆角 / 圆 / 朴素

```xml
<lh-button block>块级按钮</lh-button>
<lh-button round>圆角</lh-button>
<lh-button circle>圆</lh-button>
<lh-button plain>朴素</lh-button>
```

## 支付宝开放能力

`open-type` 透传给内置 `<button>`（getAuthorize / share 等支付宝开放能力，
与微信端的 getUserInfo / getPhoneNumber 不通用），授权回调经
`onOpentypeevent` 拿到原始 detail：

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">获取授权</lh-button>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| type | 类型（default / primary / success / warning / danger / info） | string | `default` |
| size | 尺寸（mini / small / medium / large / x-large） | string | 全局配置或 `medium` |
| plain | 朴素按钮 | boolean | `false` |
| block | 块级布局 | boolean | `false` |
| round | 圆角 | boolean | `false` |
| circle | 圆形 | boolean | `false` |
| loading | 加载中 | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| open-type | 支付宝开放能力（透传内置 button） | string | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 按钮文案 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClick | 点击（禁用 / 加载中不触发） | — |
| onOpentypeevent | 支付宝开放能力回调 | 原生事件 detail |
