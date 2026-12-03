# @lh-ui/alipay

**lh-ui 家族 · 支付宝小程序原生 UI 组件库** —— Component 构造器 + AXML / ACSS / SJS，
零第三方框架依赖，基于 [`@lh-ui/share`](../lh-ui-share) 框架无关共享层。

> [!NOTE]
> 本仓是 [lh-ui](../) 家族 web 血脉成员，组件逻辑与样式只写一次：
> 纯函数 core 与 SCSS 样式源都在 `@lh-ui/share`，本仓只写支付宝原生模板与胶水层。
> 结构翻译自 [`lh-ui-wxapp`](../lh-ui-wxapp)（微信小程序原生版），props 与事件命名
> 与 vue3 / react / uniapp / wxapp 完全对齐。

## 特性

- **纯原生零框架**：基于支付宝小程序原生 Component 构造器与模板语法，不引入
  uni-app / Vue / Taro 等任何第三方运行时框架。
- **与家族各端契约对齐**：101 个组件 + message / loading 两个命令式服务，
  API 与 `@lh-ui/vue3`、`@lh-ui/react`、`@lh-ui/uniapp`、`@lh-ui/wxapp` 对齐。
- **国风 / 水墨设计语言**：组件样式由 `@lh-ui/share` 的 SCSS 源经 ACSS 净化管线
  自动生成，令牌走 `--lh-*` CSS 变量。
- **TypeScript 源码**：组件 TS 编译为 js 后以源码形态发包，类型声明随包提供。
- **构建期样式净化**：`build-styles.mjs` 三端同源（uniapp / wxapp / alipay），
  `verify-acss` 白名单门禁硬卡。

## 安装

```bash
npm i @lh-ui/alipay
```

使用方页面的 `usingComponents` 引入组件：

```json
{
  "usingComponents": {
    "lh-button": "@lh-ui/alipay/dist/components/lh-button/lh-button"
  }
}
```

在 `app.acss` 注入主题令牌（ACSS `@import` 不解析 npm 包名，须相对
`mini_npm` 路径）：

```css
@import './mini_npm/@lh-ui/alipay/dist/theme/index.acss';
```

## 命令

```bash
pnpm install
pnpm build          # sync:share → iconfont → styles → tsc 组件 → dist/
pnpm verify:acss    # ACSS 白名单门禁
pnpm test           # 组件逻辑层单测（Vitest）
pnpm typecheck
pnpm docs:dev       # 文档站 5189
```

**真验证**：支付宝小程序开发者工具打开仓内 `miniapp/` demo 工程 →
「构建 npm」→ 预览各组件 demo 页。

## 文档

- 在线文档：<https://www.lhgb.top/lhui/alipay/>
- 家族总纲：[`docs/多端组件库规划.md`](../docs/多端组件库规划.md)
- 本仓实施计划：[`docs/alipay/alipay组件库计划.md`](../docs/alipay/alipay组件库计划.md)
- 仓内规范：[`AGENTS.md`](./AGENTS.md)

## License

Apache-2.0
