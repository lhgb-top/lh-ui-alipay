# Search 搜索框

搜索框：input 的搜索语义壳（形状 + 搜索键 + 取消）。防抖触发（窗口内多次
输入合并为一次 `modelValue` 回写）、类名与清除显隐全部消费
`@lh-ui/share/lib/core/search/logic` 纯逻辑；输入为原生 input
（`confirm-type="search"`，`onConfirm` 映射到 `search` 事件）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">请输入关键词</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以支付宝开发者工具预览为准</p>

> **平台差异（登记）**：搜索键由原生 input 的 `confirm-type="search"` +
> `onConfirm` 承接（web 三端为 Enter 键）；只读 / 禁用态清除按钮同样不显示
> （纯函数派生一致）。自定义事件绑定走支付宝驼峰口径（`bindInput` /
> `bindSearch` 等）。

## 基础用法

```xml
<lh-search
  model-value="{{value}}"
  placeholder="请输入关键词"
  aria-label="搜索商品"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## 方角与取消按钮

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="取消" bindCancel="onCancel" />
```

`cancel-text` 传入非空串才渲染取消按钮（点击触发 `cancel` 事件）。

## 禁用与只读

```xml
<lh-search model-value="固定词" disabled="{{true}}" />
<lh-search model-value="只读词" readonly="{{true}}" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 搜索词（受控） | `string` | `''` |
| placeholder | 占位文案 | `string` | `''` |
| shape | 形状 | `"round" \| "square"` | `'round'` |
| clearable | 有值时显示清除按钮 | `boolean` | `true` |
| disabled | 禁用 | `boolean` | `false` |
| readonly | 只读（可聚焦不可输入） | `boolean` | `false` |
| max-length | 最大输入长度（0 = 不截断） | `number` | `0` |
| cancel-text | 取消按钮文案（不传 / 空串 = 不渲染） | `string` | `''` |
| aria-label | 无障碍名称（未传取 placeholder / 值兜底） | `string` | `''` |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| input | 搜索词变化（防抖合并后回写；v-model 路径） | `{ value }` |
| search | 提交搜索（原生 input confirm-type=search） | `{ value }` |
| cancel | 取消按钮点击 | — |
| clear | 清除按钮点击（清除后回写空串） | — |
| focus | 聚焦 | — |
| blur | 失焦（失焦前 flush 防抖待发值） | — |

## 无障碍

根节点 `aria-role="searchbox"`，`aria-label` 未传时按
`aria-label > placeholder > 值` 兜底；清除按钮带独立 `aria-label="清除"`。
