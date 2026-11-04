# ConfigProvider 全局配置

小程序没有 provide/inject，全局配置走 **JS 模块单例 + 事件发射**（与 share 的
LhLocale 纯事件发射器形态同源）。

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" 包装：.dark 类沿级联切换暗色令牌</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">主要按钮</button>
    <button class="lh-button lh-button--default lh-button--medium">默认按钮</button>
  </div>
  <div class="lh-tag lh-tag--primary">暗色下的标签</div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（右上角主题开关可对比明色）</p>

## JS 配置（推荐）

`app.ts`：

```ts
import { setLhConfig } from '@lh-ui/alipay'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // 全局尺寸兜底
      zIndex: 2000,        // 弹层层级基准
      locale: 'zh-CN',     // 语言
      theme: 'cerblue',    // 主题预设名
    })
  },
})
```

任意位置读取或订阅变化：

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/alipay'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('配置变化', next)
})
```

## 视图包装（暗色模式）

暗色令牌以 `.dark` 类级联生效。套一层包装组件即可切换整个子树的明暗：

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| 方法 / 属性 | 说明 |
| --- | --- |
| `setLhConfig(patch)` | 合并更新配置并通知监听者 |
| `getLhConfig()` | 读取当前配置（只读视图） |
| `onLhConfigChange(fn)` | 订阅变化，返回取消订阅函数 |

## ConfigProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| mode | 主题模式（light / dark） | string | `light` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 被包装的子树 |
