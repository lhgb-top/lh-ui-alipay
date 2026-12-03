/**
 * lh-index-bar-item —— 分组内普通条目（lh-index-bar-group 子件）
 *
 * 禁用修饰经视图状态计算（attached / disabled 变化时刷新）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { buildItemClasses } from './logic'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhIndexBarItemInstance extends AlipayComponentInstance {
  refresh(): void
}

export function createLhIndexBarItemOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      disabled: { type: Boolean, value: false },
    },

    data: {
      itemClasses: [] as string[],
    },

    lifetimes: {
      attached(this: LhIndexBarItemInstance) {
        this.refresh()
      },
    },

    observers: {
      disabled: function (this: LhIndexBarItemInstance) {
        this.refresh()
      },
    },

    methods: {
      refresh(this: LhIndexBarItemInstance): void {
        const disabled = (this.properties['disabled'] as boolean) ?? false
        this.setData({ itemClasses: buildItemClasses(disabled) })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhIndexBarItemOptions())
}
