# AGENTS.md — lh-ui-alipay（支付宝小程序原生组件库）

本仓是 lh-ui 家族 **web 血脉** 的支付宝小程序原生 UI 层。动手前先读根级
`../AGENTS.md`（家族结构、Git 红线、Verification is manual）与
`../docs/alipay/alipay组件库计划.md`（本仓实施计划，总纲 D24 / M8）。

## 一、定位

- 包名 `@lh-ui/alipay`，**零第三方框架依赖**：基于支付宝小程序原生 `Component`
  构造器 + AXML / ACSS / SJS，不使用 uni-app / Vue / Taro。
- 唯一运行时依赖 `@lh-ui/share`（家族第一方共享层，core 纯函数 + SCSS 唯一样式源）。
  小程序运行时消费其 **cjs `lib/` 产物**。
- 与 `lh-ui-uniapp` / `lh-ui-wxapp` 并行不替代：uniapp 面向跨端（H5 + 微信小程序
  一套代码），wxapp 面向纯微信小程序原生工程，本仓面向**纯支付宝小程序原生工程**。
- **移植自 wxapp**（2026-11-04，M8）：组件逻辑层（logic.ts / types.ts）与 share
  契约完全对齐，模板层做 WXML→AXML 结构翻译，平台差异集中登记在本文「五」。

## 二、目录职责

```
miniapp/               # 支付宝开发者工具打开的 demo 工程（发包排除，不发布）
src/components/lh-*/   # 组件源：lh-<name>.ts + logic.ts + types.ts + .axml + .json
src/message/...        # 命令式服务：store + host 组件 + 服务 API
src/config-provider/   # JS 模块单例（小程序无 provide/inject）
src/icon/              # iconfont 产物（icon-map.ts，构建生成禁手改）
src/theme/             # page 令牌注入产物（构建生成禁手改）
scripts/               # 构建与校验脚本（与 uniapp / wxapp 同源、三端同步）
tests/                 # Vitest：组件逻辑层 + 契约 + registry
docs/                  # VitePress 站（5189，HTML 模拟器）
dist/                  # 构建产物（发包内容，gitignore）
vendor/                # local-share-sync 同步的 share 产物（gitignore）
```

## 三、红线

1. **不持有任何 core / 样式 / 文案副本**：组件逻辑引用 `@lh-ui/share/lib/core/<name>/logic`
   的纯函数；文案走 share locales；仓内出现手写 core / 组件样式副本即为违规。
2. **样式唯一源是 share**：组件 `lh-<name>.acss` 由 `build-styles.mjs` 生成（禁手改）。
   改样式请改 share 仓 `styles/<name>/index.scss` 后重跑 `pnpm build:styles`。
   例外情形（构建期组件内联 acss 补丁）必须在此登记理由并加「构建产物」注释标头。
3. **颜色一律 `var(--lh-*, fallback)`**，组件不得自行声明 `--lh-*` 变量。
4. **零第三方框架依赖**：dependencies 永远只有 `@lh-ui/share`；禁止引入任何小程序 UI /
   运行时框架。`link:` / `file:` 联调形态禁止写回 package.json 提交（家族最高约束）。
5. **`dist/`、`vendor/`、构建产物类 acss 禁手改**。
6. **三端脚本同步**：`build-styles.mjs` / `verify-acss.mjs` / `build-iconfont.mjs` 与
   `lh-ui-uniapp` / `lh-ui-wxapp` 同源，改动必须三仓同步并在脚本头注释登记。
7. 第一方符号一律 LH 前缀（常量 `LH_`、类型 `Lh`、BEM `lh-`）；第三方符号不加。

## 四、share 消费机制（本仓必读）

支付宝小程序**不经 vite**，没有 alias 联调；支付宝开发者工具的「构建 npm」把
node_modules 里的包**原样拷贝**进 `mini_npm/`，TS 不编译。

- **引用路径**：组件内一律 `require('@lh-ui/share/lib/core/<name>/logic')`（显式 cjs 路径，
  不依赖 `exports` 子路径解析——开发者工具对该映射的支持度未实测确认，固定显式路径）。
  三条解析通路分工固定：
  - 运行时（dist js 里的 require）：`@lh-ui/share/lib/...` 显式 cjs 路径
  - vitest：`vitest.config.ts` 存在性守卫 alias 正则重写到本地 `../lh-ui-share/lib`
  - tsc 类型：`tsconfig.json` 的 paths 把 `@lh-ui/share/lib/*` 映射到 `es/*`（lib/ 无 d.ts）
- **本地联动**：`scripts/local-share-sync.mjs` 三级存在性守卫（对齐原生端 `link:tokens`
  家族模式）：同级 `../lh-ui-share` 的 `es/`+`lib/` 存在 → 复制到 gitignore 的 `vendor/`
  → 否则用 node_modules 包 → 都没有则报错。`pnpm build` / `test` 前置自动调用，
  也可手动 `pnpm sync:share`。
- 兄弟 share 仓**源码**改动需先在 share 仓跑 `pnpm build` 产出 `es/`+`lib/`，再跑本仓
  `pnpm sync:share`（与原生端 `link:tokens` 语义一致）。
- **回退预案**（若 share npm 产物在小程序运行时出现 DOM/window 引用）：
  构建期把本仓用到的 share 子集打平成单一 CommonJS bundle 随包发布到 `dist/share/`。
  这是构建产物**引用**而非 core 副本（红线 1 的豁免边界，仅此一处）。

## 五、组件四件套约定与平台差异登记（本仓必读）

- 目录 `src/components/lh-<name>/`：`lh-<name>.ts`（Component options）、`logic.ts`
  （引 share core 纯函数的胶水）、`types.ts`（消费 share core types）、`lh-<name>.axml`、
  `lh-<name>.json`。
- `json` 固定形态：`{ "component": true, "styleIsolation": "shared", "multipleSlots": true,
  "addGlobalClass": true }`。**例外**：组件内部组合本库其他组件时追加
  `"usingComponents"` 相对路径（如 lh-popconfirm 内嵌 lh-button，
  `"usingComponents": { "lh-button": "../lh-button/lh-button" }`），dist 目录结构天然支持。
- **组件真源两条路径**（2026-11-05 登记）：前 23 组件为 wxapp 结构翻译；此后新增组件
  （alert / drawer / dropdown / popover / tooltip / popconfirm / tabs / steps / pagination /
  breadcrumb / timeline / segmented / input-number / select / slider / rate / form /
  progress / skeleton / statistic / transfer / tree / table / cascader / date-picker /
  time-picker / calendar / virtual-list / notification）**直接消费 share core 纯函数**
  （wxapp 当时尚无这些组件，本仓为家族首个落地的原生端。**2026-11-14 复核：wxapp
  现已补齐同名组件，且本仓 M8 批次也已补齐 autocomplete / breadcrumb-item / chart /
  collapse-item / color-picker / dropdown-item / input-tag / link / mentions /
  menu-item / result / root-portal / skeleton-item / step / sub-menu / tab-pane /
  text / timeline-item / tree-select 19 项，两仓已追平——此注记为历史口径**）。
  移植规范不变：logic 层零副本引
  `@lh-ui/share/lib/core/<name>/logic`，模板类名必须与 share styles 的 BEM 一致。
- **AXML 类名纪律**：模板只用 share styles 存在的 BEM 类（`grep styles/<name>/index.scss`
  取清单）；share 没有的结构性元素（如浮层层外拦截层）用内联 style（fixed inset）实现，
  不得自造 class。勾选标记 / 滑块等装饰常由 share styles 的 `::after` 伪元素绘制，
  模板不补内部元素。
- **【平台差异登记】与 wxapp 的实测/约定差异**（翻译自 wxapp 后手工适配，IDE 实测后回填）：
  1. **指令**：`wx:if/elif/else/for/key` → `a:if/elif/else/for/key`（机械替换）。
  2. **事件命名**：`bindtap` → `onTap`、`catchtap` → `catchTap`、`catchtouchmove` →
     `catchTouchMove`、`bindinput/focus/blur` → `onInput/onFocus/onBlur`（支付宝事件名
     驼峰）。自定义事件 `triggerEvent('xxx')` 在支付宝与微信同构。
  3. **virtualHost 缺失**：wxapp 的布局组件（space / row / col / layout / header /
     aside / main / footer）用 `"virtualHost": true` 虚拟化宿主节点，支付宝 **无此机制**，
     宿主是真实节点。flex 场景不受影响；**CSS Grid 栅格定位（lh-row/lh-col）在支付宝端
     以宿主节点为子项，表现以支付宝开发者工具实测为准**（lh-col.ts 头注释已登记）。
     registry 测试反向断言本仓 json **不得**出现 virtualHost 字段。
  4. **button 开放能力**：wxapp 的 `bindgetuserinfo/bindgetphonenumber/bindopensetting`
     等开放能力回调在支付宝不存在；支付宝走 `open-type="getAuthorize"` + `onGetAuthorize`
     （失败 `onError`）。模板已改为 `onGetAuthorize/onError` 透传为 `opentypeevent` 事件，
     props 契约（open-type 字符串）与各端一致，由使用方按平台填合法值。
  5. **image 预览**：`wx.previewImage` → `my.previewImage`，且支付宝的 `current` 参数是
     **urls 下标（number）**而非微信的 URL 字符串——lh-image 已做转换
     （`current: urls.indexOf(src)`）。
  6. **ACSS 白名单**：`verify-acss.mjs` 的规则集是支付宝基线（与 WXSS 支持面高度重叠），
     差异点以支付宝开发者工具实测后回填（风险登记 R3）。
  7. **SJS**：wxapp 经查无任何 WXS 文件（复杂 class 计算全部走 observers），本仓暂无
     SJS 翻译面；若后续引入模板内表达式，用 `<import-sjs>` 并登记。
  8. **浮层定位：SelectorQuery 测量 + share popper 纯数学**（2026-11-06 从纯 CSS
     预设升级，M-a5 F1）：popover / tooltip / popconfirm / dropdown 四浮层在 visible
     翻 true 时链式量触发器与浮层 rect（createSelectorQuery，组件内作用域 id），
     配合 `my.getSystemInfoSync()` 视口喂 `core/shared/popper` 的 computePosition
     纯数学算 `position:fixed/left/top`（内联 style 覆盖预设 class），flip 后的
     placement 驱动方位修饰类与箭头朝向；**测量任一环节失败即静默回退纯 CSS 预设
     class 定位（降级路径必须保留）**。exec 回调时浮层节点可测性以支付宝开发者工具
     实测为准（R3）。其余浮层（dialog / drawer / date-picker 等）仍为纯 CSS 预设。
  9. **setData 不可序列化值**：Date 对象需在 logic 层 plain 化（date-picker / calendar
     的日历网格映射为 year/month/day/状态字段）后才能 setData；函数与 Class 实例同理。
- **properties 键归一**：与 wxapp 同——小程序 properties 的 kebab-case 键不会自动变
  camelCase，把 `this.properties` 传给 logic 层前必须过 `src/utils/props.ts` 的
  `normalizePropsKeys`。
- 逻辑层导出纯函数工厂 `createLh<Name>Options()`：Vitest 可在不唤起 Component 构造器时
  测 properties 默认值 / observers 行为（单测与 registry 契约的基础）。
- 新增组件必须同步：`src/index.ts` 的 `LH_ALIPAY_COMPONENTS` 数组 + demo 页 + 契约测试 +
  docs 页（缺一即不合规，registry 测试反向扫描断言）。

## 六、命令速查（先 `cd lh-ui-alipay`）

| 任务 | 命令 |
| --- | --- |
| 同步 share 本地产物 | `pnpm sync:share` |
| 完整构建 | `pnpm build`（sync:share → iconfont → styles → tsc components） |
| 样式净化 | `pnpm build:styles` |
| 图标字体 | `pnpm build:iconfont` |
| 组件编译 | `pnpm build:components`（tsc + 拷贝 axml/acss/json → dist/components/） |
| ACSS 门禁 | `pnpm verify:acss`（build 之后跑；`prepublishOnly` 硬卡） |
| 单测 | `pnpm test` |
| 类型 | `pnpm typecheck`（gen-dev-tsconfig 联动兄弟 share 源后 tsc） |
| Lint / 格式化 | `pnpm lint` / `pnpm format` |
| 文档站 | `pnpm docs:dev`（5189）/ `pnpm docs:build` |
| 发版 | `pnpm release`（changeset publish）→ `pnpm release:push` |

**真验证（不可替代）**：支付宝开发者工具打开 `miniapp/` → 「构建 npm」→ 编译预览
各组件 demo 页。单测 / typecheck / 门禁通过 ≠ 小程序端可用。

## 七、Read before touching sensitive areas

- `scripts/build-styles.mjs` / `verify-acss.mjs` / `build-iconfont.mjs`：与 uniapp /
  wxapp 同源，改动前先读另两仓对应脚本的三端注释，改后三仓同步。
- `scripts/local-share-sync.mjs`：存在性守卫顺序（本地 → npm → 报错）是家族最高约束的
  体现，不要改成「直接用 npm 包」。
- `miniapp/mini.project.json`：appid 与 npm 构建配置，支付宝开发者工具可能自动回写
  临时文件（已 gitignore）。
- `.changeset/`：发包说明，新增组件一律附 minor changeset（家族约定）。

## 八、Verification is manual

单测、构建、typecheck、lint 由**用户**运行，AI 不自动执行。不要自行跑 `pnpm test*` /
`pnpm build*` / `pnpm typecheck` / `pnpm lint`，除非用户在当次请求中明确授权。交付后列出
命令清单，未经验证的门槛写「已交付（待手动验证）」，不得标 ✅。
