# List 滚动列表

触底自动加载（分页流式）：`scroll-view` 承载（`scroll-y` + `lower-threshold` +
`onScrollToLower`），状态机与触底门消费 `@lh-ui/share/lib/core/list/logic`；
loading 指示内嵌 `lh-spinner`，finished / error 文案走 share 语言包。

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">山水第一条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">花鸟第二条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">人物第三条</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">没有更多了</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以支付宝开发者工具预览为准</p>

> **平台差异（登记）**：滚动载体是组件自渲染的 `scroll-view`（`height` prop
> 指定容器高度）；页面级滚动场景由使用方页面自行驱动（组件受控工作）。
> `empty-text` / empty 插槽因内容计数不可得（小程序运行时拿不到默认插槽子节点
> 清单）在本端不生效，如需空态请用 `finished` + 自渲染 `lh-empty`。

## 基础用法

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['山水第一条', '花鸟第二条'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // 拉到数据：追加条目并置 loading=false；拉完置 finished=true；失败置 error=true
      this.setData({ items: this.data.items.concat(['人物第三条']), loading: false })
    }, 800)
  },
})
```

## 失败重试

`error` 态底部渲染「加载失败，点击重试」，点击后组件回写 `update:error` 并
重新触发 `load`（使用方拉数据）。

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 加载中（底部渲染 loading 插槽，期间不重复触发触底） | `boolean` | `false` |
| finished | 全部加载完（底部渲染「没有更多了」，停止触底监听） | `boolean` | `false` |
| error | 加载失败（底部渲染重试入口，点击重触发 load） | `boolean` | `false` |
| offset | 触底提前量 px（映射 scroll-view 的 lower-threshold） | `number` | `100` |
| immediate-check | 挂载后立即检查一次（首屏可触底时直接触发 load） | `boolean` | `true` |
| height | 滚动容器高度 px（0 = 不设定，交由使用方容器约束） | `number` | `0` |
| empty-text | 空态文案（本端不生效，仅保留契约位） | `string` | — |
| aria-label | 无障碍名称 | `string` | — |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| load | 触底（或挂载即时检查命中）：使用方拉数据后更新 loading/finished/error | — |
| update:error | error 态点击重试时回写（`{ value: false }`） | `{ value }` |

## Slots

| 名称 | 说明 |
| --- | --- |
| default（默认） | 列表条目内容 |
| loading | 加载中提示（默认 `lh-spinner`） |
| finished | 到底提示（默认「没有更多了」走语言包） |
| error | 失败提示（默认「加载失败，点击重试」，点击重触发 load） |

## 无障碍

根节点 `aria-role="feed"`，`aria-label` 未传时由 share core 的
`getListAria` 按状态生成兜底播报（加载中 / 到底 / 失败重试）。
