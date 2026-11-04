/**
 * lh-config-provider 组件逻辑胶水（纯函数）
 *
 * 【契约】与 plus / react / uniapp 的 ConfigProvider 对齐：mode 属性切换
 * .dark 类（暗色令牌沿 ACSS 级联生效）。全局配置（size / zIndex / locale /
 * theme）不在本组件——走 src/config-provider/config.ts 的 JS 模块单例
 * （小程序无 provide/inject），其默认值真源是 share core/config/types 的
 * createDefaultConfig。
 */

/** config-provider 组件的属性 */
export interface LhConfigProviderProps {
  /** 主题模式：light / dark（dark 时容器挂 .dark 类） */
  mode: string
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_CONFIG_PROVIDER_DEFAULTS: LhConfigProviderProps = {
  mode: 'light',
}

/**
 * 计算包装容器 class 列表
 * dark 模式挂 .dark（与 build-styles 生成的 page.dark/.dark 暗色令牌块对应）
 */
export function getLhConfigProviderClasses(mode: string): string[] {
  return ['lh-config-provider', mode === 'dark' ? 'dark' : ''].filter(Boolean)
}
