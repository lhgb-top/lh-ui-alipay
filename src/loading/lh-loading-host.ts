/**
 * lh-loading-host —— loading 命令式服务的挂载点组件
 *
 * 页面放一个 <lh-loading-host /> 即可使用 openLhLoading 服务。
 * 全屏遮罩 + catchtouchmove 锁定滚动（与 plus 的 lockScroll 语义一致）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../types/alipay'
import {
  getLoadingClasses,
  notifyLhLoadingHostDetached,
  subscribeLhLoading,
} from './store'

interface LhLoadingHostInstance extends AlipayComponentInstance {
  renderState: (state: import('./store').LhLoadingState) => void
  unsubscribe?: () => void
}

export function createLhLoadingHostOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: false, addGlobalClass: true, styleIsolation: 'shared' },

    data: {
      visible: false,
      text: '',
      spinner: true,
      maskStyle: '',
      classes: [] as string[],
    },

    lifetimes: {
      attached(this: LhLoadingHostInstance) {
        this.unsubscribe = subscribeLhLoading((next) => this.renderState(next))
      },
      detached(this: LhLoadingHostInstance) {
        this.unsubscribe?.()
        notifyLhLoadingHostDetached()
      },
    },

    methods: {
      renderState(this: LhLoadingHostInstance, next: import('./store').LhLoadingState) {
        this.setData({
          visible: next.visible,
          text: next.text,
          spinner: next.spinner,
          maskStyle: next.background ? `background-color: ${next.background};` : '',
          classes: getLoadingClasses(next),
        })
      },
      // catchtouchmove 拦截滚动穿透
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhLoadingHostOptions())
}
