# CircleProgress 環形進度

環形進度：`<canvas type="2d">` 畫布承載軌道圓與進度弧（share 的
`drawCircleTrack` / `drawCircleArc` 純函式直繪，幾何 / 角度換算與 web 端
同源），文字用絕對定位 `view` 覆蓋在環中心。純受控元件，無事件。

> **平台差異（登記）**：小程式範本不支援 SVG（share 的 `__svg` / `__track` /
> `__arc` 形態面向 web 端），本端用 canvas 2d 消費同一份幾何換算；canvas
> 取上下文鏈路對齊本倉 lh-chart（`SelectorQuery.fields({ node: true })`）。
> canvas 2d 的 `strokeStyle` 不解析 `var(--lh-*)`：未顯式傳 `color` /
> `track-color` 時走與亮色令牌同源的兜底常數（暗色模式下 canvas 弧色不隨
> `.dark` 切換，需暗色弧色請顯式傳 `color`）——與 lh-progress circle 形態
> 同款登記。`format` 為函式屬性，小程式資料繫結不支援，端上恆為 null，
> 文案固定取整百分號。

## 基礎用法

`model-value` 受控（0-100，自動鉗制）：

```xml
<lh-circle-progress model-value="{{50}}" />
```

## 尺寸與線寬

`size` 為環直徑（px），`stroke-width` 為描邊寬度（px）：

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## 自訂顏色

`color` 支援單色字串或漸層色陣列（陣列首尾作漸層端點）；
`track-color` 為軌道色：

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## 方向與起始角

`clockwise`（預設 true）控制弧線推進方向；`start-angle` 為起始角度
（度，0 = 12 點鐘方向，順時針為正）：

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## 端點形狀與隱藏文案

`linecap` 為描邊端點形狀（`round` / `butt` / `square`，預設 round）；
`show-text` 關閉環內預設文案（根類別名追加 `--no-text`）：

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## 無障礙

根節點 `aria-role="progressbar"` + `aria-valuenow / aria-valuemin /
aria-valuemax` 值域語意；`label` 提供自訂可達名稱：

```xml
<lh-circle-progress model-value="{{80}}" label="文件上传进度" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 進度百分比 0-100（受控，自動鉗制） | `number` | `0` |
| size | 環尺寸 px（直徑） | `number` | `120` |
| stroke-width | 描邊寬度 px | `number` | `6` |
| color | 進度色：單色或漸層色陣列 | `string \| string[]` | `''` |
| track-color | 軌道色 | `string` | `''` |
| clockwise | 順時針 | `boolean` | `true` |
| start-angle | 起始角度（度，0 = 12 點鐘方向） | `number` | `0` |
| show-text | 展示預設百分比文案 | `boolean` | `true` |
| format | 文案格式化器（端上不支援函式屬性，佔位） | `null` | `null` |
| linecap | 描邊端點形狀 | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | 無障礙可達名稱 | `string` | `''` |

## 無事件

本元件為純受控展示元件，不拋出事件。
