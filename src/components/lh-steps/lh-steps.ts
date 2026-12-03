/**
 * lh-steps —— 支付宝小程序原生 Steps 组件
 *
 * 【契约】props 与各端对齐：current / direction / clickable / status；
 * 事件 input（current 通路）/ change。步骤状态派生与连接线索引全部走
 * share core 纯函数（logic 层包装）。
 *
 * 【平台差异登记】
 * - 步骤数据走 items prop（数据驱动数组），替代插槽子组件。
 * - 连接线隐藏：ACSS 不支持 :not(:last-child)，build-styles 剥离后连接线
 *   对所有项绘制，末项 / 行末项由 --line-last 类隐藏（索引 logic 层预计算）。
 * - 横向折行 offsetTops：attached / ready 及 items / direction 变化后用
 *   createSelectorQuery().selectAllBoundingClientRect('.lh-steps__item')
 *   批量测 offsetTop 喂 logic 层 resolveStepsLineLastIndices；测量失败 /
 *   结果不合法（length 不匹配 / 非有限）时回退单行估算（仅全局末项，
 *   见 logic.ts buildEstimatedStepsOffsetTops）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_STEPS_DEFAULTS,
  buildStepsItems,
  getStepsClasses,
} from './logic'
import type { LhStepsProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 组件实例（追加本组件自定义方法） */
interface LhStepsInstance extends AlipayComponentInstance {
  buildViewState(props: LhStepsProps, measuredTops?: number[] | null): Record<string, unknown>
  /** 测量横向折行 offsetTops（失败 / 不合法回退估算，见 logic 层注释） */
  measureItemTops(): void
}

export function createLhStepsOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      current: { type: Number, value: LH_STEPS_DEFAULTS.current },
      direction: { type: String, value: LH_STEPS_DEFAULTS.direction },
      clickable: { type: Boolean, value: LH_STEPS_DEFAULTS.clickable },
      status: { type: String, value: LH_STEPS_DEFAULTS.status },
      items: { type: Array, value: LH_STEPS_DEFAULTS.items },
    },

    data: {
      classes: [] as string[],
      stepsItems: [] as Array<{
        key: string
        title: string
        description: string
        classes: string
        iconText: string
        iconFontClass: string
        ariaCurrent: string
      }>,
    },

    observers: {
      'current, direction, clickable, status, items': function (this: LhStepsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        // 先按估算渲染（items 变化后旧测量必然失效），再对新的 DOM 布局补测
        this.setData(this.buildViewState(props))
        this.measureItemTops()
      },
    },

    lifetimes: {
      attached(this: LhStepsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        this.setData(this.buildViewState(props))
        this.measureItemTops()
      },
      // ready 阶段布局已确定，补测一次兜底 attached 时节点未挂完的场景
      ready(this: LhStepsInstance) {
        this.measureItemTops()
      },
    },

    methods: {
      buildViewState(this: LhStepsInstance, props: LhStepsProps, measuredTops?: number[] | null) {
        return {
          classes: getStepsClasses(props),
          stepsItems: buildStepsItems(props, measuredTops),
        }
      },
      /**
       * 批量测横向各 item 的 offsetTop 喂 resolveStepsLineLastIndices（纯函数）。
       * 失败 / 长度不匹配 / 全部等高时保持当前渲染（估算兜底分支在 logic 层）。
       */
      measureItemTops(this: LhStepsInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        // 纵向无折行，测量无意义；空 items 也无需测
        if (props.direction !== 'horizontal' || props.items.length === 0) return
        try {
          const query = this.createSelectorQuery() as {
            selectAll: (selector: string) => {
              boundingClientRect: () => {
                exec: (callback: (result: unknown[]) => void) => void
              }
            }
          }
          query
            .selectAll('.lh-steps__item')
            .boundingClientRect()
            .exec((result) => {
              const rects = result?.[0] as Array<{ top: number }> | undefined
              if (!rects) return
              const tops = rects.map((rect) => rect.top)
              const view = this.buildViewState(props, tops)
              // 类名签名不变（无折行变化）则不重渲染，避免每帧测量回写抖动
              const prev = (this.data.stepsItems as Array<{ classes: string }>) ?? []
              const prevKey = prev.map((item) => item.classes).join('|')
              const nextKey = (view.stepsItems as Array<{ classes: string }>).map((item) => item.classes).join('|')
              if (prevKey === nextKey) return
              this.setData(view)
            })
        } catch {
          // 测量异常：保持估算渲染（logic 层兜底分支已保证连接线状态完整）
        }
      },
      onStepTap(this: LhStepsInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhStepsProps
        if (!props.clickable) return
        const index = Number(e.currentTarget?.dataset?.index)
        if (!Number.isInteger(index) || index < 0 || index >= props.items.length) return
        if (index === props.current) return
        this.triggerEvent('input', { value: index })
        this.triggerEvent('change', { index })
      },
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhStepsOptions())
}
