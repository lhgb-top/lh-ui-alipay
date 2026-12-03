# Result 結果頁

狀態圖示 + 標題 + 副標題 + 額外操作區的結果頁（Ant Design Mini / Vant / TDesign 均提供）。

> 端上適配：結果圖示以 iconfont 字形承載（MP 模板不支援 svg），狀態預設圖示由
> share getResultIconName 產出；title / sub-title 為宣告式文案 props，預設插槽
> 承載額外操作區。

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作成功</div>
    <div class="lh-result__subtitle">已儲存到草稿箱</div>
    <div class="lh-result__extra">額外操作區</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">操作失敗</div>
    <div class="lh-result__subtitle">網路異常，請稍後重試</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-result status="success" title="操作成功" sub-title="已保存">
  <view>默认插槽承载额外操作区</view>
</lh-result>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| status | 結果狀態（info / success / warning / error） | string | `info` |
| icon | 自訂圖示名（iconfont 字形；空串 = 狀態預設圖示） | string | — |
| icon-size | 圖示字級（px） | number | `64` |
| title | 標題 | string | `''` |
| sub-title | 副標題 | string | `''` |
