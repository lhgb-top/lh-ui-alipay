# Watermark 浮水印

浮水印：覆蓋在受保護內容之上的平鋪層（`pointer-events:none` + 防選中）。
文字與圖片兩種模式。

> **平台差異（登記）**：本端統一 **CSS 網格平鋪** 形態（同 uniapp /
> wxapp 口徑，無 canvas tile）——view 網格單元 + transform rotate 平鋪，
> 平鋪位置換算走 share core 的 `layoutWatermarkCells` 純函式，容器尺寸經
> createSelectorQuery 元件作用域度量；web 三端為 canvas dataURL 背景平鋪。

## 基礎用法

```xml
<lh-watermark content="lh-ui 家族" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>受保护的内容：水印叠加在本区域之上，不阻断交互。</text>
  </view>
</lh-watermark>
```

## 圖片浮水印與全螢幕

`image` 優先於 `content`；`fullscreen` 覆蓋視區（fixed 定位）：

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| content | 浮水印文字（多行以 `\n` 分隔）；image 未傳時生效 | `string` | `''` |
| image | 浮水印圖片位址；傳入時優先於 content | `string` | `''` |
| opacity | 整體不透明度（0-1） | `number` | `0.15` |
| rotate | 單元 tile 旋轉角度 | `number` | `-22` |
| gap-x | 水平間距 px | `number` | `100` |
| gap-y | 垂直間距 px（未傳取 gap-x） | `number` | — |
| font-size | 文字字級 px（未傳取 watermark.fontSize 令牌） | `number` | — |
| font-color | 文字顏色（未傳取 color.text.primary 令牌） | `string` | — |
| z-index | 浮水印層層級（未傳取 zIndex.normal） | `number` | — |
| fullscreen | true 全螢幕覆蓋；false 絕對定位於最近定位父級 | `boolean` | `false` |
| disabled | 關閉浮水印（不渲染浮水印層） | `boolean` | `false` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 受保護內容（浮水印疊加其上） |

## 無障礙

浮水印層 `aria-hidden="true"`；根節點 `aria-role="region"` + `aria-label`。
