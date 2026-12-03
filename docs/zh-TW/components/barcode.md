# Barcode 條碼

一維條碼：`<canvas type="2d">` 畫布承載 share core 的
`encodeBarcode` → `drawBarcodeToCanvas` 純繪製（CODE128 A/B/C 子集
自動擇優、EAN-13 校驗位真源與 web 端同源），畫布寬取根容器實測寬
（條模組邊長 = 寬 / 模組總數），可讀數字為獨立 `<text>` 節點。
純展示元件，無事件。

> **平台差異（登記）**：share 的 `__svg` 形態面向 web 端，本端用
> canvas 2d 消費同一份模組位數陣列；canvas 取上下文鏈路對齊本倉
> lh-qrcode（`SelectorQuery.fields({ node: true })` + dpr +
> `ctx.scale`）。canvas 2d 的 `fillStyle` 不解析 `var(--lh-*)`：
> 未顯式傳 `color` / `bg-color` 時走與亮色令牌同源的兜底常數（暗色
> 模式下 canvas 碼色不隨 `.dark` 切換，需暗色碼請顯式傳 `color`）。
> 根容器測量失敗（無 query / 寬度 0）時回退定寬形態
> （`modules × 2px / 模組`）。

## 基礎用法

`value` 為編碼文字（CODE128 僅支援 ASCII）：

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`：`value` 為 12 或 13 位數字，12 位自動補校驗位，
13 位校驗不通過時降級空態（`console.warn` 告警 + 畫布清空）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 條高與靜默區

`height` 為條高 px（預設 64）；`margin` 為左右靜默區模組數
（預設 10）：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 可讀數字

`show-text` 預設 `false`；開啟後在畫布下方渲染等寬字型數字
（EAN-13 為 13 位含校驗位，CODE128 為原文）：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 自訂前景 / 背景色

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 非法輸入降級

CODE128 含非 ASCII 字元（如中文）或 EAN-13 校驗不通過時，
`encodeBarcode` 拋錯（share 契約），元件層守衛降級空態：
`console.warn` 告警 + 畫布清空，不阻斷頁面渲染。

## 無障礙

根節點 `aria-role="img"` + `aria-label`；碼值超 32 字元截斷 +
省略號，空值取 locales 的「條碼」兜底語意。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼內容（EAN-13 為 12/13 位數字） | `string` | `''` |
| type | 編碼制式 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | 條高 px | `number` | `64` |
| margin | 左右靜默區模組數 | `number` | `10` |
| color | 前景色（條） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| show-text | 底部可讀數字 | `boolean` | `false` |

## 無事件

本元件為純展示元件，不拋出事件。
