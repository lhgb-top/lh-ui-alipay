# Qrcode 二维码

二维码：`<canvas type="2d">` 画布承载 share core 的 `encodeQrcode` →
`drawQrcodeToCanvas` 纯绘制（编码 / 纠错 / 掩码择优真源与 web 端同源），
canvas 宽高 = `size` px，单模块像素边长 = `size /（每边模块数 + 两侧静默区）。
纯展示组件，无事件。

> **平台差异（登记）**：小程序模板不支持 SVG（share 的 `__svg` 形态面向
> web 端），本端用 canvas 2d 消费同一份编码矩阵；canvas 取上下文链路对齐
> 本仓 lh-chart / lh-circle-progress（`SelectorQuery.fields({ node: true })`）。
> canvas 2d 的 `fillStyle` 不解析 `var(--lh-*)`：未显式传 `color` /
> `bg-color` 时走与亮色令牌同源的兜底常量（暗色模式下 canvas 码色不随
> `.dark` 切换，需暗色码请显式传 `color`）。`mask`（掩码）为 share 内部
> 择优参数，props 面不暴露，端上固定自动择优。

## 基础用法

`value` 为编码文本（UTF-8，支持中文）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## 尺寸

`size` 为画布边长（px）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## 纠错级别

`level` 为 `L` / `M` / `Q` / `H`（默认 `M`）；级别越高纠错能力越强，
同一文本所需版本可能越大：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## 指定版本与静默区

`version` 为 1-40（0 = 自动选最小可容纳版本）；`margin` 为静默区模块数
（默认 4）：

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## 自定义前景 / 背景色

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## 超容量降级

文本超出 v40-`level` 容量时（如 2000+ 字节），`encodeQrcode` 抛错，
组件层 try/catch 守卫降级空态：`console.warn` 告警 + 画布清空，
不阻断页面渲染。

## 无障碍

根节点 `aria-role="img"` + `aria-label`；`label` 提供自定义可达名称，
未传时以截断 `value`（前 32 字符 + 省略号）兜底语义：

```xml
<lh-qrcode value="{{payUrl}}" label="支付二维码" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 编码文本（UTF-8；空串 = 空态清空） | `string` | `''` |
| level | 纠错级别 | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 版本 1-40（0 = 自动） | `number` | `0` |
| margin | 静默区模块数 | `number` | `4` |
| color | 前景色（模块色） | `string` | `''` |
| bg-color | 背景色 | `string` | `''` |
| size | 画布边长 px | `number` | `120` |
| label | 无障碍可达名称 | `string` | `''` |

## 无事件

本组件为纯展示组件，不抛出事件。
