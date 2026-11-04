# Loading 加载遮罩

命令式服务，全屏遮罩 + 旋转图标，与 message 同为**挂载点组件模式**。

<div class="sim-frame">
  <!-- .lh-loading 是 absolute/fixed 遮罩，模拟器内降级为局部块 -->
  <div class="lh-loading lh-loading--fullscreen" style="position: relative; inset: auto; min-height: 120px; border-radius: 8px;">
    <text class="lh-iconfont lh-iconfont--loading" style="font-size: 28px;"></text>
    <span class="lh-loading__text">加载中</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 引入挂载点

```xml
<lh-loading-host />
```

```json
{
 "usingComponents": {
   "lh-loading-host": "@lh-ui/alipay/dist/loading/lh-loading-host"
 }
}
```

## 服务调用

```ts
import { closeLhLoading, showLhLoading } from '@lh-ui/alipay'

showLhLoading({ text: '加载中' })
setTimeout(() => closeLhLoading(), 1500)

// 不带文案
showLhLoading()
closeLhLoading()
```

## Options

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| text | 提示文案 | string | — |
| background | 遮罩背景色（CSS color） | string | 主题遮罩色 |
| spinner | 展示旋转图标 | boolean | `true` |

## 行为说明

- 单例遮罩：多次 `showLhLoading` 只更新文案 / 背景，不会叠层
- 遮罩 `catchtouchmove` 拦截滚动穿透（lockScroll 语义）
- 未挂载 host 时服务不报错，只打开发期 `console.warn`
