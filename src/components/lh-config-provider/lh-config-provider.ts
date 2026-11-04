/**
 * lh-config-provider —— 主题/配置包装组件
 *
 * 小程序无 provide/inject，config 单例（src/config-provider/config.ts）承载
 * 全局配置；本组件作为**可选**的视图层包装：套在页面根节点外，
 * 按 mode 属性切换 .dark 类（暗色令牌沿 ACSS 级联生效）。
 *
 * JS 配置（size / zIndex / locale / theme）直接调单例：
 *   import { setLhConfig } from '@lh-ui/alipay'
 *   setLhConfig({ size: 'large' })
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { getLhConfigProviderClasses, LH_CONFIG_PROVIDER_DEFAULTS } from './logic'
import type { LhConfigProviderProps } from './logic'

export function createLhConfigProviderOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      /** 主题模式：light / dark（切换 .dark 类，暗色令牌走 page.dark/.dark 级联） */
      mode: { type: String, value: LH_CONFIG_PROVIDER_DEFAULTS.mode },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      mode(this: AlipayComponentInstance) {
        const mode = this.properties.mode as LhConfigProviderProps['mode']
        this.setData({
          classes: getLhConfigProviderClasses(mode),
        })
      },
    },

    lifetimes: {
      attached(this: AlipayComponentInstance) {
        const mode = this.properties.mode as LhConfigProviderProps['mode']
        this.setData({
          classes: getLhConfigProviderClasses(mode),
        })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhConfigProviderOptions())
}
