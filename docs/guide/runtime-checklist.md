# 运行时调试清单（支付宝开发者工具）

本文档是 lh-ui-alipay 的**真验证**检查清单。单测 / typecheck / verify:acss 门禁通过 ≠
小程序端可用——以下条目需在支付宝开发者工具中逐页实测并回填结论。

## 当前规模

- 61 组件（23 首发 + 38 补齐，直接消费 share core 纯函数）+ 2 命令式服务
- demo 页 57 个（首页含全部入口）；docs 页 55 个
- 门禁状态（2026-11-06 本会话已执行）：`pnpm build` ✅ / `verify:acss` 65 产物零违规 ✅ /
  `pnpm test` 625 测试全绿 ✅ / `typecheck` ✅ / `lint` 干净 ✅

## 准备

1. `pnpm build`（产出 dist/components/、dist/theme/、dist/icon/）
2. 支付宝开发者工具打开 `miniapp/`（appid 见 `mini.project.json`；mini_npm 已随 build 镜像）
3. 首页应列出全部 57 个 demo 入口

## 风险登记回填位

| 编号 | 风险 | 实测结论 |
| --- | --- | --- |
| R1 | npm 构建链（mini.project.json 形态，dist 镜像 mini_npm） | 待回填 |
| R3 | ACSS 白名单与 WXSS 支持面差异 | 待回填 |
| R4 | 事件 detail 字段形态差异 | 待回填 |

## 基础与布局（既有 23 组件回归）

- [ ] button：type/size/plain/round/circle/loading/disabled 全形态渲染
- [ ] icon：iconfont 字形正常（app.acss 已引 dist/icon/iconfont.acss）
- [ ] input：float label 浮起、字数统计 `3/20`、clear 按钮
- [ ] tag / checkbox / radio / switch：修饰类与勾选态（勾选标记由 `::after` 伪元素绘制，重点看）
- [ ] dialog：遮罩展示、catchtouchmove 滚动穿透拦截、z-index 走全局配置
- [ ] divider / space / row+col 栅格（Grid 定位以宿主节点为子项，重点看）
- [ ] layout / header / aside / main / footer：flex 布局
- [ ] avatar / badge / card / empty / image（`my.previewImage` 下标转换）
- [ ] message / loading 服务：挂载点组件订阅、队列裁剪、duration 语义

## 反馈与浮层（B1）

- [ ] alert：四种语义色、图标、closable、plain
- [ ] drawer：四个 direction、mask-closable、尺寸
- [ ] dropdown：items 渲染、command 事件回调参数、层外点按关闭
- [ ] popover：placement 预设定位（纯 CSS）、箭头、插槽内容
- [ ] tooltip：dark/light、placement
- [ ] popconfirm：confirm/cancel 事件、按钮复用 lh-button（组合 usingComponents 解析）

## 导航与步骤（B2）

- [ ] tabs：标签切换、滚动
- [ ] steps：步骤连线（offsetTops 等高估算，重点看）
- [ ] pagination：页码区间与省略号、翻页
- [ ] breadcrumb：隐藏项
- [ ] timeline：时间线节点
- [ ] segmented：分段选择器

## 表单增强（B3）

- [ ] input-number：加减、步进、禁用
- [ ] select：下拉面板、选中回填
- [ ] slider：touch 拖拽取值
- [ ] rate：星级选择
- [ ] form / form-item：校验与错误文案

## 数据展示（B4）

- [ ] progress：线性/圆形进度
- [ ] skeleton：骨架行宽序列
- [ ] statistic：格式化数值
- [ ] transfer：穿梭框勾选搬运
- [ ] tree：扁平列表渲染、展开收起
- [ ] table：表头/行渲染、scroll-view 滚动
- [ ] cascader：级联面板列

## 日期与高级（B5）

- [ ] date-picker：日历网格（Date 已 plain 化，重点看选中态）
- [ ] time-picker：时间列
- [ ] calendar：月历
- [ ] virtual-list：scroll-view 滚动渲染窗口；`estimated-item-height` 动态高度模式（测量 patch 后窗口与 totalHeight 平滑收敛）
- [ ] notification：visible 驱动、duration 自动关闭；`stack` 堆叠队列模式（多卡 translateY 偏移，测量校正时序看 R3）

## 重点实测项（构建管线刚改过，优先看）

- [ ] pagination **激活态页码底色**：share 的 `.lh-pagination__page--active` 与 `:hover` 变体是逗号连体规则，净化管线已改为按分片过滤（此前基样式被连坐删除）——打开 pagination demo 直接看当前页高亮是否渲染
- [ ] table **斑马纹**：share 的 `:nth-child(even)` 在净化期改写为 `--even` 修饰类，行斑马由端侧预计算补类承载——给 table 传 `stripe` 属性看隔行底色
- [ ] calendar / date-picker **日历网格渲染**：logic 层已把 Date 对象 plain 化（year/month/day/状态字段），选中态与禁用态重点看
- [ ] progress 的 `type="circle"`：canvas 2d 实绘（弧色不解析 CSS 变量——暗色模式需显式传 color；老基础库无 canvas node 时静默跳过）
- [ ] 表单 aria：checkbox/radio/switch/slider/rate 根节点 aria 属性（读屏表现真机实测）；空 label 时 aria-label 空值落图的读屏回退
- [ ] config-provider demo 的暗色运行时切换（`.dark` 支路 + `page.dark` 复合选择器在 ACSS 的解析支持度，R3）
- [ ] checkbox / radio / switch / dialog：勾选标记与滑块由 share styles 的 `::after` 伪元素绘制——四种形态（默认/选中/禁用/半选）逐一渲染看伪元素是否生效

## 市场调研补齐（M-a5 的 8 组件，新增实测面）

- [ ] collapse：手风琴/多开、受控 onChange 回写、展开动画（grid-template-rows 0fr/1fr）
- [ ] descriptions：border 模式、span 跨列、column 固定值布局
- [ ] spinner：三档尺寸、自定义颜色（border 圆环降级视觉，对端上观感做判断）
- [ ] affix：**CSS sticky 在页面级与 scroll-view 内的表现**（R3 待回填）；offset-bottom 精确模式配 scroll-top 回写
- [ ] backtop：页面级 my.pageScrollTo 回顶；visibility-height 阈值显隐
- [ ] anchor：`my.createSelectorQuery()` 页面作用域批量测量（R3 待回填）；my.pageScrollTo selector 跳转；高亮联动
- [ ] menu：垂直手风琴展开、水平/折叠浮层子菜单（CSS 预设方位近似定位）
- [ ] upload：my.chooseImage 选图入列、max-count 满额 exceed、accept/大小拒绝 reject、my.previewImage 预览、删除回写

## 回填规范

- 每条记录「✅ 通过 / ⚠️ 异常（截图+控制台日志）」
- 异常项登记到 `docs/alipay/alipay组件库计划.md` 的 R1–R4 风险表并同步 AGENTS.md「五」
- 平台差异确认后，把对应头注释的「待 IDE 实测」标记改为实测结论与日期
