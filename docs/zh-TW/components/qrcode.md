# Qrcode 二維碼

二維碼：`<canvas type="2d">` 畫布承載 share core 的 `encodeQrcode` →
`drawQrcodeToCanvas` 純繪製（編碼 / 糾錯 / 遮罩擇優真源與 web 端同源），
canvas 寬高 = `size` px，單模組像素邊長 = `size /（每邊模組數 + 兩側靜默區）。
純展示元件，無事件。

> **平台差異（登記）**：小程式模板不支援 SVG（share 的 `__svg` 形態面向
> web 端），本端用 canvas 2d 消費同一份編碼矩陣；canvas 取上下文鏈路對齊
> 本倉 lh-chart / lh-circle-progress（`SelectorQuery.fields({ node: true })`）。
> canvas 2d 的 `fillStyle` 不解析 `var(--lh-*)`：未顯式傳 `color` /
> `bg-color` 時走與亮色令牌同源的兜底常數（暗色模式下 canvas 碼色不隨
> `.dark` 切換，需暗色碼請顯式傳 `color`）。`mask`（遮罩）為 share 內部
> 擇優參數，props 面不暴露，端上固定自動擇優。

## 基礎用法

`value` 為編碼文字（UTF-8，支援中文）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## 尺寸

`size` 為畫布邊長（px）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## 糾錯級別

`level` 為 `L` / `M` / `Q` / `H`（預設 `M`）；級別越高糾錯能力越強，
同一文字所需版本可能越大：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## 指定版本與靜默區

`version` 為 1-40（0 = 自動選最小可容納版本）；`margin` 為靜默區模組數
（預設 4）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## 自訂前景 / 背景色

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 超容量降級

文字超出 v40-`level` 容量時（如 2000+ 位元組），`encodeQrcode` 拋錯，
元件層 try/catch 守衛降級空態：`console.warn` 告警 + 畫布清空，
不阻斷頁面渲染。

## 無障礙

根節點 `aria-role="img"` + `aria-label`；`label` 提供自訂可達名稱，
未傳時以截斷 `value`（前 32 字元 + 省略號）兜底語義：

```xml
<lh-qrcode value="{{payUrl}}" label="支付二维码" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼文字（UTF-8；空串 = 空態清空） | `string` | `''` |
| level | 糾錯級別 | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 版本 1-40（0 = 自動） | `number` | `0` |
| margin | 靜默區模組數 | `number` | `4` |
| color | 前景色（模組色） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| size | 畫布邊長 px | `number` | `120` |
| label | 無障礙可達名稱 | `string` | `''` |

## 無事件

本元件為純展示元件，不拋出事件。
