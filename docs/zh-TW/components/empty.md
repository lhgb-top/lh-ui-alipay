# Empty 空狀態

空狀態佔位：圖示插畫 + 描述 + 操作區。

> 端內差異：預設水墨插畫為 svg 形態，小程式不支援 `<svg>`——降級為 iconfont
> 圖示插畫；自訂插畫走 `image` prop。vue3 / uniapp 端的預設插槽插畫因小程式
> 無法探測插槽內容而不支援。

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">這裡空空如也</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-empty description="这里空空如也"></lh-empty>
```

## 自訂圖片與操作區

```xml
<lh-empty image="https://…/empty.png" description="没有找到相关结果">
  <lh-button slot="actions" size="small" type="primary">返回首页</lh-button>
</lh-empty>
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| description | 空狀態描述文案 | string | — |
| image | 自訂圖片 URL（替代預設圖示插畫） | string | — |

## Slots

| 插槽 | 說明 |
| --- | --- |
| actions | 底部操作區（按鈕群組） |
