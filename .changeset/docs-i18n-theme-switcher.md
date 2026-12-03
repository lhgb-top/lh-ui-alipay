---
'@lh-ui/alipay': patch
---

文档站九语言 + 主题预设切换器（统一工程）：
- config.ts 重写为家族 LOCALES + UI + buildLocales 模式（内容门禁 existsSync），
  补 nav / 侧边栏 / 页脚 / 暗色开关九语言文案，指南服务标签数据化；
- 新增 data/component-labels.ts（7 组 94 项，九语言标签沿用兄弟仓同源数据）；
- 新增预设色板切换器 + useDocsPresetTheme composable + config 防闪烁脚本 +
  `--vp-c-brand*` 映射 + scripts/local-share-alias.mjs 本地联动守卫；
- 完成指南（7 篇，含运行时调试清单）、服务（2 篇）与首页九语言译本，
  组件页翻译按批次推进中；
- 修复切换器语言判断：page.lang 恒 undefined（PageData 无此字段），改用
  useData().lang（按路由解析 locale lang），外语页切换器标题与预设名
  不再固定显示中文。
