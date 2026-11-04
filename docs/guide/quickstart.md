# 快速上手

## 一个最小页面

`pages/index/index.json`：

```json
{
 "navigationBarTitleText": "首联",
 "usingComponents": {
   "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.axml`：

```xml
<view style="padding: 16px;">
  <lh-button type="primary" onClick="onTap">点我</lh-button>
</view>
```

`pages/index/index.ts`：

```ts
Page({
  onTap() {
    my.showToast({ content: 'clicked' })
  },
})
```

## 命令式服务（message / loading）

小程序没有动态挂载节点的能力，命令式服务采用**挂载点组件模式**：在页面 axml 放置
host 组件即可（少放不会导致报错，只会触发开发期 `console.warn`）：

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/alipay'
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

Page({
  onSave() {
    openLhMessage.success('保存成功')
  },
  onSubmit() {
    showLhLoading({ text: '提交中' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / 事件命名对齐

所有组件的 props 与事件命名与 vue3 / react / uniapp 端逐一对齐（契约真源是
`@lh-ui/share` 的 `src/core/<组件>/types.ts`），跨端迁移只需改模板语法。命名约定：

- 属性一律 **kebab-case**（`label-position`、`show-word-limit`），与小程序模板惯例一致
- 事件一律 **on&lt;Name&gt;**（`onClick`、`onChange`、`onClose`；组件内 `triggerEvent`
  发出，支付宝 AXML 以 `on + 首字母大写` 绑定）
- 布尔属性遵循小程序写法（`disabled`、`plain` 直接写出即为 true）
