/**
 * lh-index-bar-group —— 锚定分组的锚点头 + 组内容容器（lh-index-bar 子件）
 *
 * 纯结构件：锚点 id（供父级 scroll-into-view 定位）与 data-index（供父级
 * selectorQuery 度量回读索引键）。激活高亮在父级侧栏索引项，不在锚点头。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import { buildAnchorId } from './logic'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhIndexBarGroupInstance extends AlipayComponentInstance {
  refresh(): void
}

export function createLhIndexBarGroupOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      index: { type: String, value: '' },
    },

    data: {
      anchorId: '',
    },

    lifetimes: {
      attached(this: LhIndexBarGroupInstance) {
        this.refresh()
      },
    },

    observers: {
      index: function (this: LhIndexBarGroupInstance) {
        this.refresh()
      },
    },

    methods: {
      refresh(this: LhIndexBarGroupInstance): void {
        const index = (this.properties['index'] as string) ?? ''
        this.setData({ anchorId: buildAnchorId(index) })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhIndexBarGroupOptions())
}
