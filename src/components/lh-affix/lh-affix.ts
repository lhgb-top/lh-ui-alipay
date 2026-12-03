/**
 * lh-affix —— 固钉 / 吸顶
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）；事件 fixedChange
 * （detail.fixed = 当前固定态，精确路径下抛出）。
 *
 * 【平台差异登记】（详见 logic.ts）
 * - 仅 offset-top（默认）走 CSS sticky，零测量；
 * - 设了 offset-bottom 走 JS 精确路径：ready 期 createSelectorQuery 量占位
 *   元素 rect 存基准，`scroll-top` prop（使用方绑定所在 scroll-view 的
 *   onScroll detail.scrollTop / 页面 onPageScroll）驱动 deriveAffixRect +
 *   share isAffixFixed 判定，视口高度取 my.getSystemInfoSync().windowHeight；
 * - 组件无法监听祖先滚动容器：未绑定 scroll-top 时精确路径恒不固定，
 *   sticky 路径不受影响（CSS 自身完成联动）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_AFFIX_DEFAULTS,
  deriveAffixRect,
  getAffixClasses,
  getAffixContentStyle,
  getAffixPlaceholderStyle,
  isAffixStickyMode,
  shouldAffixBeFixed,
} from './logic'
import type { LhAffixMeasurement, LhAffixProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhAffixInstance extends AlipayComponentInstance {
  stateProps(): LhAffixProps
  syncViewState(): void
  measureAffix(): void
  updateFixed(): void
}

/** 支付宝 SelectorQuery 最小类型（select → boundingClientRect → exec 链式） */
interface SelectorQueryLike {
  select(selector: string): { boundingClientRect(): { exec(callback: (result: unknown[]) => void): void } }
}

/** 视口高度（my.getSystemInfoSync().windowHeight；非小程序环境/异常回退 0 表示未就绪） */
function getWindowHeight(): number {
  try {
    if (typeof my === 'undefined' || typeof my.getSystemInfoSync !== 'function') return 0
    const height = Number(my.getSystemInfoSync().windowHeight)
    return Number.isFinite(height) && height > 0 ? height : 0
  } catch {
    return 0
  }
}

/** boundingClientRect 结果归一为基准（非有限视为测量失败） */
function asMeasurement(raw: unknown, scrollTop: number): LhAffixMeasurement | null {
  if (!raw || typeof raw !== 'object') return null
  const rect = raw as Record<string, unknown>
  const top = Number(rect.top)
  const height = Number(rect.height)
  if (!Number.isFinite(top) || !Number.isFinite(height)) return null
  return { top, height, scrollTop }
}

export function createLhAffixOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      'offset-top': { type: Number, value: LH_AFFIX_DEFAULTS.offsetTop },
      'offset-bottom': { type: Number, value: LH_AFFIX_DEFAULTS.offsetBottom },
      disabled: { type: Boolean, value: LH_AFFIX_DEFAULTS.disabled },
      'scroll-top': { type: Number, value: LH_AFFIX_DEFAULTS.scrollTop },
    },

    data: {
      fixed: false,
      classes: [] as string[],
      contentStyle: '',
      placeholderStyle: '',
      // 精确路径测量基准（纯数据，setData 安全）
      measure: null as LhAffixMeasurement | null,
      viewportHeight: 0,
    },

    observers: {
      'offset-top, offset-bottom, disabled': function (this: LhAffixInstance) {
        this.syncViewState()
        const props = this.stateProps()
        // 切到精确路径且尚无基准时补测（sticky 路径无需测量）
        if (!isAffixStickyMode(props) && !this.data.measure) {
          this.measureAffix()
        }
      },
      'scroll-top': function (this: LhAffixInstance) {
        this.updateFixed()
      },
    },

    lifetimes: {
      attached(this: LhAffixInstance) {
        this.syncViewState()
      },
      ready(this: LhAffixInstance) {
        // 精确路径首次测量（渲染后节点可测；sticky 路径跳过）
        if (!isAffixStickyMode(this.stateProps())) {
          this.measureAffix()
        }
      },
    },

    methods: {
      /** 归一化后的 props（properties 键归一，AGENTS 五） */
      stateProps(this: LhAffixInstance): LhAffixProps {
        return normalizePropsKeys(this.properties) as unknown as LhAffixProps
      },
      /** 同步类名 / 内容 style（offset 变化或 fixed 变化时调） */
      syncViewState(this: LhAffixInstance) {
        const props = this.stateProps()
        // sticky 模式不存在 fixed 态（纯 CSS）；精确模式按内部态取
        const fixed = !isAffixStickyMode(props) && (this.data.fixed as boolean)
        this.setData({
          classes: getAffixClasses(fixed),
          contentStyle: getAffixContentStyle(props, fixed),
        })
      },
      /** 测量占位元素基准 rect（仅未固定时测；固定态 rect 无意义） */
      measureAffix(this: LhAffixInstance) {
        if (this.data.fixed as boolean) return
        try {
          const query = this.createSelectorQuery() as SelectorQueryLike
          query
            .select('.lh-affix')
            .boundingClientRect()
            .exec((result) => {
              const measure = asMeasurement(result?.[0], this.stateProps().scrollTop)
              if (!measure) return
              const viewportHeight = getWindowHeight()
              this.setData({ measure, viewportHeight })
              this.updateFixed()
            })
        } catch {
          // 测量失败：保持非固定（share 样式的 .lh-affix 文档流原位兜底）
        }
      },
      /** 精确路径固定态判定（基准 + share isAffixFixed 真源） */
      updateFixed(this: LhAffixInstance) {
        const props = this.stateProps()
        if (isAffixStickyMode(props)) return
        const measure = this.data.measure as LhAffixMeasurement | null
        const viewportHeight = this.data.viewportHeight as number
        if (!measure || !viewportHeight) return
        const rect = deriveAffixRect(measure, props.scrollTop)
        const fixed = shouldAffixBeFixed(props, rect, viewportHeight)
        if (fixed === (this.data.fixed as boolean)) return
        this.setData({
          fixed,
          classes: getAffixClasses(fixed),
          contentStyle: getAffixContentStyle(props, fixed),
          placeholderStyle: fixed ? getAffixPlaceholderStyle(measure.height) : '',
        })
        this.triggerEvent('fixedChange', { fixed })
      },
    },
  }
}

// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhAffixOptions())
}
