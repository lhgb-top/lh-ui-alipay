/**
 * VitePress 配置（lh-ui-alipay 文档站，端口 5189）
 *
 * 【家族对齐】结构与 uniapp 仓的 docs/.vitepress/config.ts 同构：
 * base = /lhui/alipay/（已登记进 build-docs-all / deploy-docs / nginx 矩阵）、
 * cleanUrls: true（产物形态 file，见 docs/部署/nginx-lhui.conf.md）、
 * 备案适配器走家族 sync-beian 管线（docs/.beian/）。
 */
import { defineConfig } from 'vitepress'
import { beianCopyright } from './beian'

const env = process.env
const hostname = env.DOCS_HOSTNAME || 'https://www.lhgb.top'
const base = env.DOCS_BASE || '/lhui/alipay/'

export default defineConfig({
  lang: 'zh-CN',
  title: 'lh-ui-alipay',
  description: '支付宝小程序原生 UI 组件库（Component + AXML/ACSS/SJS，零第三方框架依赖）',
  base,
  cleanUrls: true,
  lastUpdated: true,
  // sitemap：产物输出 sitemap.xml，robots.txt 指向 https://www.lhgb.top/lhui/alipay/sitemap.xml
  sitemap: {
    hostname: hostname + base,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '512x512', href: `${base}logo.png` }],
    ['link', { rel: 'icon', sizes: '32x32', href: `${base}favicon.ico` }],
    ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` }],
    ['meta', { property: 'og:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'twitter:image', content: `${hostname}${base}og.png` }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
  ],
  themeConfig: {
    footer: {
      message: beianCopyright('zh-CN', base),
    },
    nav: [
      { text: '指南', link: '/guide/installation' },
      { text: '组件', link: '/components/button' },
      { text: '服务', link: '/services/message' },
      { text: '家族', link: 'https://www.lhgb.top/lhui/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: '开始',
          items: [
            { text: '安装', link: '/guide/installation' },
            { text: '快速上手', link: '/guide/quickstart' },
            { text: '与 uniapp 的关系', link: '/guide/uniapp-relation' },
            { text: '与 vue3 / uniapp 的差异', link: '/guide/differences' },
            { text: '平台能力与验证', link: '/guide/platform' },
            { text: '常见问题', link: '/guide/faq' },
          ],
        },
      ],
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' },
            { text: 'Icon 图标', link: '/components/icon' },
            { text: 'Tag 标签', link: '/components/tag' },
          ],
        },
        {
          text: '配置',
          items: [{ text: 'ConfigProvider 全局配置', link: '/components/config-provider' }],
        },
        {
          text: '布局',
          items: [
            { text: 'Divider 分割线', link: '/components/divider' },
            { text: 'Space 间距', link: '/components/space' },
            { text: 'Grid 栅格', link: '/components/grid' },
            { text: 'Layout 布局', link: '/components/layout' },
          ],
        },
        {
          text: '数据展示',
          items: [
            { text: 'Avatar 头像', link: '/components/avatar' },
            { text: 'Badge 徽标', link: '/components/badge' },
            { text: 'Card 卡片', link: '/components/card' },
            { text: 'Empty 空状态', link: '/components/empty' },
            { text: 'Image 图片', link: '/components/image' },
          ],
        },
        {
          text: '表单组件',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Checkbox 复选框', link: '/components/checkbox' },
            { text: 'Radio 单选框', link: '/components/radio' },
            { text: 'Switch 开关', link: '/components/switch' },
          ],
        },
        {
          text: '反馈',
          items: [{ text: 'Dialog 对话框', link: '/components/dialog' }],
        },
      ],
      '/services/': [
        {
          text: '命令式服务',
          items: [
            { text: 'Message 消息提示', link: '/services/message' },
            { text: 'Loading 加载', link: '/services/loading' },
          ],
        },
      ],
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    lastUpdatedText: '最后更新',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },
})
