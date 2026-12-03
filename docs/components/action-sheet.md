# ActionSheet 动作面板

底部圆角卡片动作菜单：列表型 `items`（相邻同 group 划组、禁用、
自定义色 / 危险色）、顶部标题、底部取消按钮。显隐走受控
`model-value`（同 dialog 口径），遮罩为内联 fixed 层（share 样式只
画面板本体，遮罩归各端 overlay 体系），进出动画由 `--visible` 修饰
（transform translateY）承载。分组、禁用、遮罩关闭判定与类名走
share core 纯函数。

> **平台差异（登记）**：`update:modelValue` 带冒号事件名 AXML 无法以
> `on` + 驼峰形绑定（本仓既有登记），组件层仍
> `triggerEvent('update:modelValue')` 保证六端事件名契约。**本端
> 使用方推荐绑定 `onSelect` / `onCancel` 后受控回写 `model-value`**
> （示例见下）；遮罩关闭仅走 `update:modelValue`，需要时可关
> `close-on-click-mask` 改由取消按钮受控关闭。
> `cancel-text` 为三态：未传 = 渲染取消按钮（文案取 locales 兜底），
> 空串 = 隐藏。

## 基础用法

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">打开面板</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '拍照', group: 'capture' },
      { name: '从相册选择', group: 'capture' },
      { name: '删除', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `选择了 ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## 标题与二级说明

```ts
items: [
  { name: '保存到本地', subname: '下载原图到相册' },
]
```

```xml
<lh-action-sheet title="选择操作" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## 分组

相邻同 `group` 的项划为一组（组间分隔线由样式承载）；不传 `group`
的相邻项并入同一默认组。

## 禁用与自定义色

`disabled` 置灰不可点；`color: 'danger'` 走危险色，其他非空色值
按内联色落地：

```ts
items: [
  { name: '清空记录', color: 'danger' },
  { name: '导出为图片', color: '#2B4C7C' },
  { name: '不久后开放', disabled: true },
]
```

## 取消按钮

`cancel-text` 未传时渲染取消按钮（文案走 locales，可改语言包）；
传空串隐藏：

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## 遮罩与安全区

`close-on-click-mask` 默认 `true`（点遮罩走 `update:modelValue`
关闭）；`safe-area-inset-bottom` 默认 `true`。滚动穿透由
`catchTouchMove` 拦截。

## 无障碍

根节点 `aria-role="dialog"` + `aria-label`（标题优先，否则 share
兜底标识）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 显隐（受控） | `boolean` | `false` |
| items | 动作项列表 | `LhActionSheetItem[]` | `[]` |
| title | 顶部标题 | `string` | `''` |
| cancel-text | 取消按钮文案（空串隐藏） | `string` | `undefined` |
| close-on-click-mask | 点遮罩关闭 | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全区留白 | `boolean` | `true` |

### LhActionSheetItem

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| name | 展示名称 | `string` |
| subname | 二级说明（次行灰字） | `string` |
| disabled | 禁用该项（置灰不可点） | `boolean` |
| color | 文字色（`'danger'` 走危险色；其他值内联色） | `string` |
| group | 分组 key（相邻同 key 划组） | `string` |

## 事件

| 事件名 | 说明 | 回调参数 |
| --- | --- | --- |
| update:modelValue | 受控回写（AXML 不可绑定，登记差异） | `{ visible: boolean }` |
| select | 点击可用项（推荐绑定：回写隐藏 + 业务处理） | `{ index: number, name: string }` |
| cancel | 点击取消按钮 | 无 |
