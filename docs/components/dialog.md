# Dialog 对话框

页面级遮罩弹窗。滚动穿透用 `catchtouchmove` 拦截（小程序无 DOM 解法）。

> 小程序无 ESC 键，`close-on-press-escape` 声明保留（API 对齐）但在端上不生效。

<div class="sim-frame">
  <!-- mask 类是 fixed 定位，模拟器内降级为局部绝对定位 -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">提示</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">确定删除这条记录吗？</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">取消</button>
        <button class="lh-button lh-button--primary lh-button--small">确定</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-button type="primary" onClick="open">打开</lh-button>

<lh-dialog visible="{{visible}}" title="提示" onClose="onClose">
  <view>内容区</view>
  <view slot="footer">
    <lh-button onClick="onClose">取消</lh-button>
    <lh-button type="primary" onClick="onConfirm">确定</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示 | boolean | `false` |
| title | 标题 | string | — |
| width | 宽度（数值补 px） | number / string | — |
| top | 距顶偏移 | string | — |
| lock-scroll | 锁滚动（遮罩 catchtouchmove） | boolean | `true` |
| close-on-click-modal | 点遮罩关闭 | boolean | `true` |
| close-on-press-escape | ESC 关闭（端上忽略） | boolean | `true` |
| position | 位置（top / center / bottom） | string | `center` |
| z-index | 层级（未设置走全局配置 `getLhConfig().zIndex`） | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 内容区 |
| footer | 操作区（按钮行） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onClose | 关闭 | `{ reason }`（modalClick / close） |
