# NoticeBar 公告栏

横向通告条：跑马灯滚动播报（`mode="roll"`）或静止展示
（`mode="none"`），左侧通告图标 + 关闭按钮，`\n` 分隔多行时逐条
轮换。滚动几何（是否溢出、时长换算、无缝循环复制份数、首播延迟）
全部为 share 纯函数；端上以 `setData` 驱动 `transform: translateX`
帧步进（小程序 CSS animation 的重启 / 轮换不可控）。

> **平台差异（登记）**：滚动位移按 share 契约编排「右沿进 → 左沿
> 出」（一轮距离 = 内容宽 + 容器宽，时长由 share
> `noticeRollDurationMs` 换算），帧步进 ≈ 30fps（端上性能折衷）；
> 滚动态文案先经 setData 落 share `noticeLoopText` 的复制形态
> （渲染回调确认后重测内容宽）。测量任一环节失败 → 静态展示
> （降级路径必须保留）。`replay` 事件在每轮循环重播时抛出（多行
> 时即轮换信号）；关闭为端内一次性态（`close` 事件 + 隐藏，
> props 变化时恢复）。

## 基础用法

```xml
<lh-notice-bar text="价格调整通知：全场水墨主题组件 8 折起，活动截至本月底。"></lh-notice-bar>
```

## 多行逐条轮换

`\n` 分隔的文案逐条滚动（每轮 `replay` 后切下一条，循环到首条）：

```xml
<lh-notice-bar text="{{ '系统维护通知：今晚 22:00-23:00\n新版组件已发布，欢迎体验' }}"></lh-notice-bar>
```

## 静止模式

`mode="none"` 不滚动（内容溢出时按样式截断）：

```xml
<lh-notice-bar text="静止公告" mode="none"></lh-notice-bar>
```

## 速率与首播延迟

`speed` 为滚动速率（px/s，默认 60）；`delay` 为首播延迟（ms，
默认 1000）：

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## 左侧图标与关闭按钮

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // 关闭为端内隐藏；props 变化（如换文案）时恢复显示
  },
})
```

## 手动复播

经 `selectComponent` 调 `replay()` 重置轮换并重新测量编排：

```ts
this.selectComponent('#notice').replay()
```

## 无障碍

根节点 `aria-role="region"` + `aria-label`（当前播报文案，
share `getNoticeBarAria` 兜底）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 播报文案（`\n` 多行逐条轮换） | `string` | `''` |
| mode | 播报模式 | `'roll' \| 'none'` | `'roll'` |
| speed | 滚动速率 px/s | `number` | `60` |
| delay | 首次播放延迟 ms | `number` | `1000` |
| closeable | 右侧关闭按钮 | `boolean` | `false` |
| left-icon | 左侧通告图标名 | `string` | `''` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| close | 点击关闭按钮（端内隐藏） | 无 |
| replay | 每轮循环重播（多行轮换信号） | 无 |

## 方法

| 方法名 | 说明 |
| --- | --- |
| replay | 手动复播：重置轮换下标与端内关闭态，重新测量编排 |
