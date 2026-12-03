# Drawer 抽屉

遮罩式侧边/全边抽屉。滚动穿透用 `catchtouchmove` 拦截。

> 圈焦（focus-trap）为 DOM 语义，端上无意义：`shouldDrawerTrapFocus` 契约保留但忽略。
> `size` 未设置时按 direction 走 share 预设宽度/高度。

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">抽屉标题</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">右侧抽屉内容区</div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-button onClick="open">打开抽屉</lh-button>

<lh-drawer visible="{{visible}}" title="抽屉标题" direction="right" onClose="onClose">
  <view>内容区</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示（受控） | boolean | `false` |
| title | 标题 | string | — |
| direction | 方向（right / left / top / bottom） | string | `right` |
| size | 面板尺寸（width/height，数值补 px；未设置按 direction 走 share 兜底 30%） | number / string | `30%` |
| mask-closable | 点遮罩关闭 | boolean | `false` |
| show-close | 显示右上角关闭按钮 | boolean | `true` |
| lock-scroll | 锁滚动（catchtouchmove） | boolean | `true` |
| close-on-esc | ESC 关闭（端上忽略） | boolean | `true` |
| z-index | 层级（未设置走全局配置） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 内容区 |
| footer | 底部操作区 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClose | 关闭 | `{ reason }`（maskClick / close） |
