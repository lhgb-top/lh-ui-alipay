/**
 * lh-backtop —— 返回顶部
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）；事件 click（detail 无载荷，
 * 回顶动作由组件执行）。
 *
 * 【平台差异登记】（详见 logic.ts）
 * - share 的 DOM 直连实现（resolveScrollTarget / getScrollTop / backToTop /
 *   supportsScrollEnd）端上整体替换：页面级回顶走 my.pageScrollTo，
 *   scroll-view 模式组件内接管 scroll-top setData；
 * - page 模式的可见性由使用方 onPageScroll → scroll-top prop 驱动
 *   （组件无法监听页面滚动）；
 * - scroll-view 模式 onScroll 内同步 controlTop（回顶时把 0 写回 scroll-top
 *   属性才有属性变化驱动滚动；scroll-with-animation 承载平滑动画）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_BACKTOP_DEFAULTS,
  getBackTopAriaFields,
  getBackTopButtonStyle,
  getBackTopClasses,
  getBackTopScrollStyle,
  isBackTopButtonVisible,
  isBackTopScrollViewMode,
} from './logic'
import type { LhBackTopProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhBackTopInstance extends AlipayComponentInstance {
  stateProps(): LhBackTopProps
  syncViewState(): void
  updateVisible(scrollTop: number): void
}

/** 按模式取有效 scrollTop：scroll-view 模式忽略外部 scroll-top prop */
function effectiveScrollTop(props: LhBackTopProps, internalTop: number): number {
  return isBackTopScrollViewMode(props) ? internalTop : props.scrollTop
}

export function createLhBackTopOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'visibility-height': { type: Number, value: LH_BACKTOP_DEFAULTS.visibilityHeight },
      duration: { type: Number, value: LH_BACKTOP_DEFAULTS.duration },
      target: { type: String, value: LH_BACKTOP_DEFAULTS.target },
      'scroll-top': { type: Number, value: LH_BACKTOP_DEFAULTS.scrollTop },
      height: { type: null, value: LH_BACKTOP_DEFAULTS.height },
      right: { type: Number, value: LH_BACKTOP_DEFAULTS.right },
      bottom: { type: Number, value: LH_BACKTOP_DEFAULTS.bottom },
    },

    data: {
      visible: false,
      classes: [] as string[],
      buttonStyle: '',
      containerStyle: '',
      isScrollView: false,
      // scroll-view 模式：scroll-top 属性受控值（onScroll 同步、点击回 0）
      controlTop: 0,
      // 无障碍（getBackTopAriaFields 端侧轻量纯函数）
      ariaRole: 'button',
      ariaLabel: '',
    },

    observers: {
      'visibility-height, target': function (this: LhBackTopInstance) {
        this.syncViewState()
        this.updateVisible(effectiveScrollTop(this.stateProps(), this.data.controlTop as number))
      },
      'right, bottom, height': function (this: LhBackTopInstance) {
        this.syncViewState()
      },
      'scroll-top': function (this: LhBackTopInstance) {
        // scroll-view 模式忽略外部 prop（内部 onScroll 驱动）
        this.updateVisible(effectiveScrollTop(this.stateProps(), this.data.controlTop as number))
      },
    },

    lifetimes: {
      attached(this: LhBackTopInstance) {
        this.syncViewState()
        this.updateVisible(effectiveScrollTop(this.stateProps(), 0))
      },
    },

    methods: {
      /** 归一化后的 props（properties 键归一，AGENTS 五） */
      stateProps(this: LhBackTopInstance): LhBackTopProps {
        return normalizePropsKeys(this.properties) as unknown as LhBackTopProps
      },
      /** 同步按钮 / 容器 style 与模式标记 */
      syncViewState(this: LhBackTopInstance) {
        const props = this.stateProps()
        const aria = getBackTopAriaFields()
        this.setData({
          isScrollView: isBackTopScrollViewMode(props),
          buttonStyle: getBackTopButtonStyle(props),
          containerStyle: getBackTopScrollStyle(props),
          ariaRole: aria.role,
          ariaLabel: aria.label,
        })
      },
      /** 可见性切换（share isBackTopVisible 真源，类名随之重算） */
      updateVisible(this: LhBackTopInstance, scrollTop: number) {
        const props = this.stateProps()
        const visible = isBackTopButtonVisible(props, scrollTop)
        if (visible === (this.data.visible as boolean)) return
        this.setData({ visible, classes: getBackTopClasses(visible) })
      },
      /** scroll-view 模式内部滚动联动（onScroll detail.scrollTop 纯数字） */
      onScroll(this: LhBackTopInstance, event: AlipayBaseEvent) {
        const detail = event.detail as { scrollTop?: unknown } | undefined
        const scrollTop = Number(detail?.scrollTop)
        if (!Number.isFinite(scrollTop)) return
        // 同步 controlTop：回顶时写 0 才有属性变化驱动滚动
        this.setData({ controlTop: scrollTop })
        this.updateVisible(scrollTop)
      },
      /** 点击回顶：先发事件，page 模式 my.pageScrollTo / scroll-view 模式 controlTop 置 0 */
      onTap(this: LhBackTopInstance) {
        this.triggerEvent('click', {})
        const props = this.stateProps()
        if (isBackTopScrollViewMode(props)) {
          this.setData({ controlTop: 0 })
          return
        }
        try {
          if (typeof my === 'undefined' || typeof my.pageScrollTo !== 'function') return
          my.pageScrollTo({ scrollTop: 0, duration: props.duration })
        } catch {
          // my.pageScrollTo 不可用：事件已抛，使用方可自行回顶
        }
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhBackTopOptions())
}
