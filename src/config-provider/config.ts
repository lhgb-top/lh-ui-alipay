/**
 * config-provider —— 小程序端全局配置单例
 *
 * 小程序没有 provide/inject，本模块用「JS 模块单例 + 事件发射」承载
 * share 的 LhConfigState（尺寸 / zIndex / 主题 / 语言），组件 observers
 * 监听变化。灵感来自 share 的 LhLocale 纯事件发射器形态（家族特意去响应式化
 * 就是为了适配这类环境）。
 *
 * 使用方在 app.ts 里 `setLhConfig({ size: 'large' })` 即可全局生效。
 *
 * 【同源登记】逻辑与 plus / react 的 ConfigProvider 对齐（share core/config 的
 * createDefaultConfig 是默认值真源）。
 */
import { createDefaultConfig } from '@lh-ui/share/lib/core/config/types'
import type { LhComponentLanguage, LhComponentSize } from '@lh-ui/share/lib/core/shared/types'
import type { LhThemePresetName } from '@lh-ui/share/lib/theme/types'

/** 小程序端可配置项（与 share LhConfigState 字段对齐） */
export interface LhAlipayConfig {
  size?: LhComponentSize
  zIndex?: number
  locale?: LhComponentLanguage
  theme?: LhThemePresetName
}

/** 配置视图：读回时 size 仍可为 undefined（未配置即走组件默认值），其余补默认值 */
export type LhAlipayConfigResolved = Required<Omit<LhAlipayConfig, 'size'>> & Pick<LhAlipayConfig, 'size'>

type LhConfigListener = (config: LhAlipayConfigResolved) => void

const listeners = new Set<LhConfigListener>()

/** 当前配置（size 允许 undefined；其余字段补 createDefaultConfig 默认值） */
const config: LhAlipayConfigResolved = {
  size: undefined,
  zIndex: createDefaultConfig().zIndex,
  locale: createDefaultConfig().locale,
  theme: createDefaultConfig().theme,
}

/** 读取当前配置（返回只读视图） */
export function getLhConfig(): LhAlipayConfigResolved {
  return config
}

/** 更新配置（浅合并），立即通知监听者 */
export function setLhConfig(patch: LhAlipayConfig): void {
  Object.assign(config, patch)
  for (const listener of listeners) listener(config)
}

/** 订阅配置变化，返回取消订阅函数（组件 detached 时调用） */
export function onLhConfigChange(listener: LhConfigListener): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
