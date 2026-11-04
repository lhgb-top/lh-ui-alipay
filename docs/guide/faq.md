# 常见问题

## 如何按需引入？

页面 json 的 `usingComponents` 显式声明即天然按需——未声明的组件不进包：

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

## 样式覆盖与主题定制

- 组件 json 固定 `addGlobalClass: true` + `styleIsolation: 'shared'`：页面 acss 可直接
  覆写组件内部类名（`lh-button--primary` 等 BEM 类）。
- 颜色/圆角/字号全部走 `var(--lh-*, fallback)` 令牌：改令牌即换肤，别覆写具体属性。
- 暗色：`page.dark` 自动生效；局部暗色用 [ConfigProvider](/components/config-provider)
  的 `mode="dark"` 包装（`.dark` 类沿 DOM 级联）。

## px 与 rpx

组件库一律 px 直出（与 uniapp 端同口径）。需要随屏幕缩放时，在使用方侧自行换算，
或对页面根节点做整体 `transform: scale` 的方案由使用方自担。

## setLhConfig 之后组件没变？

全局配置是组件**计算 class 时**的兜底读取，已挂载实例不会自动重算。推荐在 `app.ts`
启动时一次性配置；确需运行时切换的，触发一次组件属性更新（或重建节点）。详见
[端差异 · 行为差异点](/guide/differences)。

## vendor/ 目录是什么？

`scripts/local-share-sync.mjs` 在非家族布局（同级找不到 `../lh-ui-share`）下，
把 npm 包 `@lh-ui/share` 的产物同步进 gitignore 的 `vendor/` 供构建读取。它和
`dist/` 一样是本地产物，不要提交、不要手改。

## 构建产物可以手改吗？

不可以。`lh-<name>.acss`、`src/theme/index.acss`、`src/icon/icon-map.ts`、
`docs/.vitepress/theme/lh-styles.css` 均为脚本生成：改 share 仓的样式源后重跑
`pnpm build:styles`；改文档站模拟器样式重跑 `pnpm build:docs-styles`。

## 跨端怎么选？

跨端（H5 + 小程序一套代码）选 uniapp 端；纯支付宝小程序原生工程、零框架开销选本仓。
两者共享 share 契约与样式源，API 一致，迁移成本在运行时边界（见
[端差异](/guide/differences)）。
