/**
 * @lh-ui/alipay —— 支付宝小程序原生 UI 组件库总入口
 *
 * 【契约】组件清单为 registry 测试反向扫描的断言源（新增组件必须同步此处 +
 * demo + 契约测试 + docs，缺一即不合规，见 AGENTS.md 红线 7）。
 * 运行时引用 share 的 cjs lib 产物（开发者工具「构建 npm」消费）。
 */

/** 组件目录清单（src/components 下的真实组件，registry 测试反向扫描断言） */
export const LH_ALIPAY_COMPONENTS = [
  'lh-button',
  'lh-icon',
  'lh-input',
  'lh-tag',
  'lh-checkbox',
  'lh-radio',
  'lh-switch',
  'lh-dialog',
  'lh-config-provider',
  // M-w5 布局与基础
  'lh-divider',
  'lh-space',
  'lh-row',
  'lh-col',
  'lh-layout',
  'lh-header',
  'lh-aside',
  'lh-main',
  'lh-footer',
  'lh-avatar',
  'lh-badge',
  'lh-card',
  'lh-empty',
  'lh-image',
] as const

/** 挂载点组件清单（命令式服务的宿主组件） */
export const LH_ALIPAY_HOSTS = ['lh-message-host', 'lh-loading-host'] as const

/** 包元信息（与 package.json version 保持一致） */
export const LH_ALIPAY_VERSION = '0.1.0'

// 组件逻辑层纯函数工厂（单测与 TS 使用方消费；组件注册请走 usingComponents）
export { createLhButtonOptions } from './components/lh-button/lh-button'
export { createLhIconOptions } from './components/lh-icon/lh-icon'
export { createLhInputOptions } from './components/lh-input/lh-input'
export { createLhTagOptions } from './components/lh-tag/lh-tag'
export { createLhCheckboxOptions } from './components/lh-checkbox/lh-checkbox'
export { createLhRadioOptions } from './components/lh-radio/lh-radio'
export { createLhSwitchOptions } from './components/lh-switch/lh-switch'
export { createLhDialogOptions } from './components/lh-dialog/lh-dialog'
export { createLhConfigProviderOptions } from './components/lh-config-provider/lh-config-provider'
// M-w5 布局与基础
export { createLhDividerOptions } from './components/lh-divider/lh-divider'
export { createLhSpaceOptions } from './components/lh-space/lh-space'
export { createLhRowOptions } from './components/lh-row/lh-row'
export { createLhColOptions } from './components/lh-col/lh-col'
export { createLhLayoutOptions } from './components/lh-layout/lh-layout'
export { createLhHeaderOptions } from './components/lh-header/lh-header'
export { createLhAsideOptions } from './components/lh-aside/lh-aside'
export { createLhMainOptions } from './components/lh-main/lh-main'
export { createLhFooterOptions } from './components/lh-footer/lh-footer'
export { createLhAvatarOptions } from './components/lh-avatar/lh-avatar'
export { createLhBadgeOptions } from './components/lh-badge/lh-badge'
export { createLhCardOptions } from './components/lh-card/lh-card'
export { createLhEmptyOptions } from './components/lh-empty/lh-empty'
export { createLhImageOptions } from './components/lh-image/lh-image'
export { createLhMessageHostOptions } from './message/lh-message-host'
export { createLhLoadingHostOptions } from './loading/lh-loading-host'

// 命令式服务
export { openLhMessage } from './message'
export type { LhMessageHandle, LhMessageOptions } from './message'
export { showLhLoading, closeLhLoading } from './loading'

// 全局配置单例
export { getLhConfig, onLhConfigChange, setLhConfig } from './config-provider/config'
export type { LhAlipayConfig } from './config-provider/config'
