/**
 * lh-pull-refresh —— 支付宝小程序原生 PullRefresh 组件（新组件族批次 1）
 *
 * 页面级降级形态（登记）：本端 scroll-view 无 refresher，组件为「受控刷新
 * 容器」——使用方在页面级 onPullDownRefresh 中置 modelValue=true，组件
 * 渲染 loading 头部视图；拉完数据置 false，进入 success 短暂提示后复位。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_PULL_REFRESH_SUCCESS_MS,
  createLhPullRefreshViewState,
  type LhPullRefreshViewState,
} from './logic'
import type { LhPullRefreshProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义字段与方法） */
interface LhPullRefreshInstance extends AlipayComponentInstance {
  successFlag: boolean
  successTimer: ReturnType<typeof setTimeout> | null
  readProps(): LhPullRefreshProps
  refresh(): void
  clearSuccessTimer(): void
}

export function createLhPullRefreshOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'model-value': { type: Boolean, value: false },
      'head-height': { type: null, value: 50 },
      'pulling-text': { type: String, value: '' },
      'loosing-text': { type: String, value: '' },
      'loading-text': { type: String, value: '' },
      'success-text': { type: String, value: '' },
      disabled: { type: Boolean, value: false },
      'aria-label': { type: String, value: '' },
    },

    data: {
      classes: [] as string[],
      headText: '',
      showHead: false,
      headHeight: 0,
      ariaBusy: false,
    },

    lifetimes: {
      attached(this: LhPullRefreshInstance) {
        this.successFlag = false
        this.successTimer = null
        this.refresh()
      },
      detached(this: LhPullRefreshInstance) {
        this.clearSuccessTimer()
      },
    },

    observers: {
      'model-value, head-height, pulling-text, loosing-text, loading-text, success-text, disabled':
        function (this: LhPullRefreshInstance) {
          const modelValue = this.readProps().modelValue
          // modelValue 由 true 转 false：进入 success 短暂提示后复位
          if (!modelValue && this.successFlag === false && (this.data.ariaBusy as boolean)) {
            this.successFlag = true
            this.clearSuccessTimer()
            this.successTimer = setTimeout(() => {
              this.successFlag = false
              this.refresh()
            }, LH_PULL_REFRESH_SUCCESS_MS)
          }
          this.refresh()
        },
    },

    methods: {
      readProps(this: LhPullRefreshInstance): LhPullRefreshProps {
        return normalizePropsKeys(this.properties) as unknown as LhPullRefreshProps
      },

      refresh(this: LhPullRefreshInstance): void {
        const props = this.readProps()
        const view: LhPullRefreshViewState = createLhPullRefreshViewState(props, this.successFlag)
        this.setData(view)
      },

      clearSuccessTimer(this: LhPullRefreshInstance): void {
        if (this.successTimer !== null) {
          clearTimeout(this.successTimer)
          this.successTimer = null
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhPullRefreshOptions())
}
