# Transfer 穿梭框

双面板勾选搬运：左面板（源）与右面板（目标），两侧各带搜索框与全选，中间按钮按勾选搬运。

> 端上登记：双列列表走 scroll-view 纵向滚动；勾选框用原生 `<checkbox>`（整行
> onTap 触发勾选）；半选态原生 checkbox 无 indeterminate，部分选中仅由计数文案
> 体现。键盘导航端上无键盘事件，不实现。面板标题 / 空态文案默认走语言包，
> 可用 `left-title` / `right-title` 覆盖。

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 列表一</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="请输入搜索内容" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 苹果</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> 葡萄</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> 列表二</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 香蕉</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> 芒果</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: '苹果' },
      { key: 2, label: '香蕉' },
      { key: 3, label: '葡萄', disabled: true },
      { key: 4, label: '芒果' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

`value` 传数组时受控（等价各端 modelValue），`input` 事件需外层回写；
不传 `value` 时走组件内部态。勾选仅是草稿，点中间按钮才搬运并触发
`input` / `change`（`direction` 为 `left-to-right` / `right-to-left`）。

## 自定义面板标题与禁用

```xml
<lh-transfer data="{{transferData}}" left-title="未选水果" right-title="已选水果"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| value | 源区（左侧）键集合；传数组受控，否则内部态 | array | — |
| data | 全量数据（按 key 分配到左右两侧；item 可 disabled） | array | `[]` |
| left-title | 左面板标题（未传递取语言包） | string | 语言包 `transfer.sourceTitle` |
| right-title | 右面板标题（未传递取语言包） | string | 语言包 `transfer.targetTitle` |
| disabled | 是否禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onInput | 值同步（v-model 语义，受控模式需回写 value） | `{ value }` |
| onChange | 搬运后触发 | `{ value, direction }` |
