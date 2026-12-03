# PullRefresh 下拉刷新

下拉刷新：手势状态机 pulling → loosing → loading → success，状态机与
文案派生全部消费 `@lh-ui/share/lib/core/pull-refresh/logic` 纯逻辑。

> **平台差异（登记）**：本端 scroll-view **无 refresher 能力**，组件降级
> 为「受控刷新容器」——使用方在页面级 `onPullDownRefresh` 中置
> `model-value=true`，组件渲染 loading 头部视图；拉完数据置 `false`，
> 进入 success 短暂提示（500ms）后复位。uniapp/wxapp 用 scroll-view
> refresher 事件映射（见各端文档）；web 三端为 touch 手势。

## 基础用法（页面级驱动）

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">条目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** 页面级下拉刷新：触发后置 refreshing=true */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // 拉完置 false，成功提示后自动复位
      })
    }, 800)
  },
})
```

页面需在 `miniapp/mini.project.json` 或页面 `style` 中开启下拉刷新
（支付宝开发者工具「下拉刷新」预览）。页面 `onPullDownRefresh` 是本端
唯一真触发源（登记页面级用法）。

## 自定义头部

`head` 具名插槽替换默认文案提示：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>加载中…</text></view>
  <view>内容</view>
</lh-pull-refresh>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 刷新中（受控：页面 onPullDownRefresh / 业务侧置 true） | `boolean` | `false` |
| head-height | 头部高度 / 吸附高度 px | `number` | `50` |
| pulling-text | 下拉提示（未传走语言包 pullRefresh.pulling） | `string` | `''` |
| loosing-text | 释放提示（未传走语言包 pullRefresh.loosing；本端仅静态渲染） | `string` | `''` |
| loading-text | 刷新中提示（未传走语言包 pullRefresh.loading） | `string` | `''` |
| success-text | 成功提示（未传走语言包 pullRefresh.success） | `string` | `''` |
| disabled | 禁用（头部不渲染） | `boolean` | `false` |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 页面内容 |
| head | 自定义头部（loading / success 态渲染） |

## 无障碍

根节点 `aria-busy` 反映刷新中。
