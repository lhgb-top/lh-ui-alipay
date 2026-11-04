# 平台能力与验证

支付宝小程序原生运行时的能力边界、组件库的适配策略，以及「单测通过 ≠ 小程序可用」的
真验证流程。

## 平台能力矩阵（P0 组件逐条结论）

| 组件 | 原生实现方式 | 降级 / 注意 |
| --- | --- | --- |
| button | `<button>` 内置标签 + 自定义样式 | 保留 open-type 支付宝开放能力（getAuthorize 等），回调统一经 `onGetAuthorize` / `onError` 透传为 `opentypeevent` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 字体 | 不支持 `<svg>`；iconfont 管线与 uniapp 同源 |
| input | `<input>` / `<textarea>` 内置标签 | v-model 对应 `onInput` + `value` 受控；平台属性透传 |
| tag | `<view>` 纯样式 | 无平台差异 |
| checkbox / radio | 自绘 view（样式可控、与 vue3 视觉一致） | group 语义用组件内 `triggerEvent` 模拟 |
| switch | 自绘 view | 内置 `<switch>` 样式难统一，弃用 |
| dialog | 页面级 mask + 自定义动画，`catchTouchMove` 拦截滚动穿透 | ESC 关闭不生效（无键盘） |
| config-provider | JS 模块单例 + 事件发射 | 无 provide/inject |
| message / loading | 挂载点组件 + 模块级 store 推送 | 页面各放一个 host；未挂载时开发期告警 |

后续批次组件的平台适配结论逐批回填本表（弹层定位、picker、scroll-view 复用等）。

## ACSS 白名单

小程序对样式有静默丢弃行为（不支持的写法不报错、直接失效），组件库用两道防线：

1. **构建期净化**：`build:styles` 把 share 样式源机械变换为合法 ACSS（见
   [端差异](/guide/differences) 的样式清单）。
2. **产物门禁**：`verify:acss` 扫描全部生成产物（theme / iconfont / 组件 / 服务宿主），
   命中通配符、属性选择器、`:not()`、`:nth-*`、裸标签、`:hover`、`@media prefers-*`
   即构建失败；作 `prepublishOnly` 硬卡。

## 真验证（不可替代）

单测 / typecheck / 门禁通过只覆盖 JS 逻辑层与产物合法性，**视觉与交互必须真机链路**：

1. 支付宝开发者工具打开 `miniapp/` 目录
2. 工具菜单「构建 npm」（本仓 demo 镜像已预置 `mini_npm/`，构建后覆盖为一致形态）
3. 编译预览首页，逐组件进入 demo 页走查
4. 重点：明暗主题切换（config-provider 包装 `.dark` 级联）、弹层遮罩（dialog 滚动穿透）、
   命令式服务（message / loading 挂载点）

## 最低基础库与工程配置

- 组件库只用基础组件 API（`Component` / CSS 变量），无高阶基础库依赖；
  demo 工程由支付宝开发者工具直接打开 `miniapp/` 目录编译。
- 使用方工程需支持 **npm 构建**与 **CSS 变量**（基础库 2.x 均满足）。
