# Statistic 統計數值

標題 + 數值的前綴 / 值 / 後綴結構，精度與千分位在 logic 層預先計算為字串（範本做不到）。

> 端上差異：`aria-live="polite"` 值變化播報在小程式 view 上支援度未實測，不寫；
> 超大數走字串入參（`value` 為 string 時不經 Number 中轉，不丟精度）。

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">本月銷售額</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">帳戶餘額</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">元</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-statistic title="本月销售额" value="{{92860}}"></lh-statistic>
```

## 精度與千分位

```xml
<lh-statistic title="客单价" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="不分组" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` 經 share `safePrecision` 淨化到 [0, 100]；`separator` 置空表示不分組。

## 前綴 / 後綴

```xml
<lh-statistic title="账户余额" value="{{8888}}" prefix="¥" suffix="元"></lh-statistic>
```

## 超大數

```xml
<lh-statistic title="恒星数估计" value="100000000000000000000"></lh-statistic>
```

字串 value 走 share 的字串格式化路徑，不丟精度。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 標題（數值上方一行） | string | `''` |
| value | 統計數值（number 或純數字字串，字串承載超大數） | string / number | `0` |
| precision | 小數位數（淨化到 [0, 100]） | number | `0` |
| separator | 千位分隔符（空串不分組） | string | `,` |
| prefix | 前綴（如貨幣符號 ¥） | string | `''` |
| suffix | 後綴（如單位 元） | string | `''` |

## Events

元件為純展示型，無輸出事件。
