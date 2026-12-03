/**
 * lh-config-provider 逻辑层单测（纯函数，无 share core 依赖）
 *
 * 全局配置（size / zIndex / locale / theme）不在本组件——走
 * src/config-provider/config.ts 的 JS 模块单例，其默认值真源是
 * share core/config/types 的 createDefaultConfig。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_CONFIG_PROVIDER_DEFAULTS,
  getLhConfigProviderClasses,
} from '../../src/components/lh-config-provider/logic'
import { getLhConfig } from '../../src/config-provider/config'

describe('lh-config-provider logic', () => {
  it('默认 mode 为 light（与 plus 的 withDefaults 一致）', () => {
    expect(LH_CONFIG_PROVIDER_DEFAULTS.mode).toBe('light')
  })

  it('dark 模式挂 .dark 类（暗色令牌沿 ACSS 级联）', () => {
    expect(getLhConfigProviderClasses('dark')).toEqual(['lh-config-provider', 'dark'])
  })

  it('light 模式只有基类', () => {
    expect(getLhConfigProviderClasses('light')).toEqual(['lh-config-provider'])
  })

  it('未识别的 mode 不挂 .dark（仅基类，不产出脏类）', () => {
    expect(getLhConfigProviderClasses('auto')).toEqual(['lh-config-provider'])
    expect(getLhConfigProviderClasses('')).toEqual(['lh-config-provider'])
  })

  it('类名输出可直接喂 setData（纯字符串数组）', () => {
    getLhConfigProviderClasses('dark').forEach((c) => expect(typeof c).toBe('string'))
  })

  it('全局配置单例默认值与 share createDefaultConfig 对齐（zIndex 2000 / locale zh-CN）', () => {
    const config = getLhConfig()
    expect(config.zIndex).toBe(2000)
    expect(config.locale).toBe('zh-CN')
    // size 允许 undefined（未配置即走组件默认值）
    expect(config.size).toBeUndefined()
  })
})
