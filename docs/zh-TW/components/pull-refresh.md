# PullRefresh 下拉重新整理

下拉重新整理：手勢狀態機 pulling → loosing → loading → success，狀態機與
文案派生全部消費 `@lh-ui/share/lib/core/pull-refresh/logic` 純邏輯。

> **平台差異（登記）**：本端 scroll-view **無 refresher 能力**，元件降級
> 為「受控重新整理容器」——使用方在頁面級 `onPullDownRefresh` 中置
> `model-value=true`，元件渲染 loading 頭部視圖；拉完資料置 `false`，
> 進入 success 短暫提示（500ms）後復位。uniapp/wxapp 用 scroll-view
> refresher 事件映射（見各端文件）；web 三端為 touch 手勢。

## 基礎用法（頁面級驅動）

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">条目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** 頁面級下拉重新整理：觸發後置 refreshing=true */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // 拉完置 false，成功提示後自動復位
      })
    }, 800)
  },
})
```

頁面需在 `miniapp/mini.project.json` 或頁面 `style` 中開啟下拉重新整理
（支付寶開發者工具「下拉重新整理」預覽）。頁面 `onPullDownRefresh` 是本端
唯一真觸發源（登記頁面級用法）。

## 自訂頭部

`head` 具名插槽替換預設文案提示：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>加载中…</text></view>
  <view>内容</view>
</lh-pull-refresh>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 重新整理中（受控：頁面 onPullDownRefresh / 業務側置 true） | `boolean` | `false` |
| head-height | 頭部高度 / 吸附高度 px | `number` | `50` |
| pulling-text | 下拉提示（未傳走語言包 pullRefresh.pulling） | `string` | `''` |
| loosing-text | 釋放提示（未傳走語言包 pullRefresh.loosing；本端僅靜態渲染） | `string` | `''` |
| loading-text | 重新整理中提示（未傳走語言包 pullRefresh.loading） | `string` | `''` |
| success-text | 成功提示（未傳走語言包 pullRefresh.success） | `string` | `''` |
| disabled | 停用（頭部不渲染） | `boolean` | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 頁面內容 |
| head | 自訂頭部（loading / success 態渲染） |

## 無障礙

根節點 `aria-busy` 反映重新整理中。
