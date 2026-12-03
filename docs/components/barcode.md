# Barcode 条形码

一维条形码：`<canvas type="2d">` 画布承载 share core 的
`encodeBarcode` → `drawBarcodeToCanvas` 纯绘制（CODE128 A/B/C 子集
自动择优、EAN-13 校验位真源与 web 端同源），画布宽取根容器实测宽
（条模块边长 = 宽 / 模块总数），可读数字为独立 `<text>` 节点。
纯展示组件，无事件。

> **平台差异（登记）**：share 的 `__svg` 形态面向 web 端，本端用
> canvas 2d 消费同一份模块位数组；canvas 取上下文链路对齐本仓
> lh-qrcode（`SelectorQuery.fields({ node: true })` + dpr +
> `ctx.scale`）。canvas 2d 的 `fillStyle` 不解析 `var(--lh-*)`：
> 未显式传 `color` / `bg-color` 时走与亮色令牌同源的兜底常量（暗色
> 模式下 canvas 码色不随 `.dark` 切换，需暗色码请显式传 `color`）。
> 根容器测量失败（无 query / 宽度 0）时回退定宽形态
> （`modules × 2px / 模块`）。

## 基础用法

`value` 为编码文本（CODE128 仅支持 ASCII）：

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`：`value` 为 12 或 13 位数字，12 位自动补校验位，
13 位校验不通过时降级空态（`console.warn` 告警 + 画布清空）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 条高与静默区

`height` 为条高 px（默认 64）；`margin` 为左右静默区模块数
（默认 10）：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 可读数字

`show-text` 默认 `false`；开启后在画布下方渲染等宽字体数字
（EAN-13 为 13 位含校验位，CODE128 为原文）：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 自定义前景 / 背景色

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 非法输入降级

CODE128 含非 ASCII 字符（如中文）或 EAN-13 校验不通过时，
`encodeBarcode` 抛错（share 契约），组件层守卫降级空态：
`console.warn` 告警 + 画布清空，不阻断页面渲染。

## 无障碍

根节点 `aria-role="img"` + `aria-label`；码值超 32 字符截断 +
省略号，空值取 locales 的「条形码」兜底语义。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 编码内容（EAN-13 为 12/13 位数字） | `string` | `''` |
| type | 编码制式 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | 条高 px | `number` | `64` |
| margin | 左右静默区模块数 | `number` | `10` |
| color | 前景色（条） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| show-text | 底部可读数字 | `boolean` | `false` |

## 无事件

本组件为纯展示组件，不抛出事件。
