# ColorPicker 颜色选择器

触发器 + 面板（饱和度板 / 色相 / 透明度滑杆 / 预设色 / hex-rgb 输入）的颜色选择器
（Ant Design Mini / TDesign 均提供）。

> 端上适配：面板在组件树内以内联 fixed style 定位（无 root-portal）+ SelectorQuery
> 度量 + share popper 纯数学（AGENTS 五.8 浮层口径），测量失败收起面板；拖拽走
> touch 三事件 + 度量缓存换算（wxapp / uniapp MP 分支同构）；饱和度板背景为当前
> 色相的 hsl 纯色（双层渐变 share styles 无此规则，端上不私自补视觉，留 share 侧
> 统一补）；键盘微调不接入（MP 无键盘事件）。wxapp 的 update:model-value 事件端上
> 以 change 承载（连字符 + 冒号无法在 AXML 绑定）。

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前颜色（hex / rgb 字符串，空串为未选） | string | `''` |
| format | 输出格式（hex / rgb） | string | `hex` |
| show-alpha | 透明度滑杆 | boolean | `false` |
| predefine | 预设色板（hex / rgb 字符串数组） | array | `[]` |
| size | 尺寸 | string | `medium` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 占位符 | string | `''` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 颜色变化（拖拽实时 / 输入两步 / 色块直选） | `{ value }` |
| onClear | 清空 | `{}` |
| onVisibleChange | 面板显隐 | `{ visible }` |
