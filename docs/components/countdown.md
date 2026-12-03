# Countdown 倒计时

实时倒计时：墙钟差值驱动（后台切换不漂移），支持受控直显与非受控自走两种模式，
格式化令牌 `DD / HH / mm / ss / S`。纯逻辑消费 `@lh-ui/share/lib/core/countdown/logic`。

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以支付宝开发者工具预览为准</p>

## 基础用法

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 受控直显

回写事件统一走 `bindChange`（本仓 update:model-value 连字符+冒号事件名无法在
AXML 驼峰绑定的既定口径）。

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 剩余毫秒（受控直显：组件不自驱动） | `number` | — |
| time | 非受控总时长 ms（挂载后 auto-start 自走） | `number` | — |
| format | 格式化串（令牌 `DD/HH/mm/ss/S`） | `string` | `'HH:mm:ss'` |
| auto-start | 非受控模式挂载后自动开始 | `boolean` | `true` |
| millisecond | 逐帧刷新（毫秒位显示时建议开启） | `boolean` | `false` |
| disabled | 禁用（灰化并暂停计时） | `boolean` | `false` |
| aria-label | 无障碍名称（未传取格式化文案） | `string` | — |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| change | 剩余毫秒变化（非受控每步回调；受控回写同走此事件） | `{ value }` |
| finish | 倒计时归零 | — |

## 无障碍

- 根元素 `aria-role="timer"`，可达名称取 `aria-label` 或格式化文案
