# CircleProgress 进度环

环形进度：`<canvas type="2d">` 画布承载轨道圆与进度弧（share 的
`drawCircleTrack` / `drawCircleArc` 纯函数直绘，几何 / 角度换算与 web 端
同源），文字用绝对定位 `view` 覆盖在环中心。纯受控组件，无事件。

> **平台差异（登记）**：小程序模板不支持 SVG（share 的 `__svg` / `__track` /
> `__arc` 形态面向 web 端），本端用 canvas 2d 消费同一份几何换算；canvas
> 取上下文链路对齐本仓 lh-chart（`SelectorQuery.fields({ node: true })`）。
> canvas 2d 的 `strokeStyle` 不解析 `var(--lh-*)`：未显式传 `color` /
> `track-color` 时走与亮色令牌同源的兜底常量（暗色模式下 canvas 弧色不随
> `.dark` 切换，需暗色弧色请显式传 `color`）——与 lh-progress circle 形态
> 同款登记。`format` 为函数属性，小程序数据绑定不支持，端上恒为 null，
> 文案固定取整百分号。

## 基础用法

`model-value` 受控（0-100，自动钳制）：

```xml
<lh-circle-progress model-value="{{50}}" />
```

## 尺寸与线宽

`size` 为环直径（px），`stroke-width` 为描边宽度（px）：

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## 自定义颜色

`color` 支持单色字符串或渐变色数组（数组首尾作渐变端点）；
`track-color` 为轨道色：

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## 方向与起始角

`clockwise`（默认 true）控制弧线推进方向；`start-angle` 为起始角度
（度，0 = 12 点钟方向，顺时针为正）：

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## 端点形状与隐藏文案

`linecap` 为描边端点形状（`round` / `butt` / `square`，默认 round）；
`show-text` 关闭环内默认文案（根类名追加 `--no-text`）：

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## 无障碍

根节点 `aria-role="progressbar"` + `aria-valuenow / aria-valuemin /
aria-valuemax` 值域语义；`label` 提供自定义可达名称：

```xml
<lh-circle-progress model-value="{{80}}" label="文件上传进度" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 进度百分比 0-100（受控，自动钳制） | `number` | `0` |
| size | 环尺寸 px（直径） | `number` | `120` |
| stroke-width | 描边宽度 px | `number` | `6` |
| color | 进度色：单色或渐变色数组 | `string \| string[]` | `''` |
| track-color | 轨道色 | `string` | `''` |
| clockwise | 顺时针 | `boolean` | `true` |
| start-angle | 起始角度（度，0 = 12 点钟方向） | `number` | `0` |
| show-text | 展示默认百分比文案 | `boolean` | `true` |
| format | 文案格式化器（端上不支持函数属性，占位） | `null` | `null` |
| linecap | 描边端点形状 | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | 无障碍可达名称 | `string` | `''` |

## 无事件

本组件为纯受控展示组件，不抛出事件。
