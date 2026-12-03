/**
 * lh-form —— 支付宝小程序原生 Form 组件
 *
 * 【契约】props 与各端对齐（见 logic.ts 头注释）。
 * 容器 + 编排角色：经 relations 收集子 lh-form-item 节点，
 * - model / rules / 标签配置在 link 与自身变化时主动下发；
 * - validate() 逐项 await 子节点的 validateField，聚合为 errors 对象并发
 *   validate 事件；
 * - resetFields() 逐项调子节点的 resetField（由 item 发 reset 事件，外层回写）。
 *
 * 【平台差异登记】见 logic.ts 头注释（无 provide/inject 的下发机制 / Promise
 * 语义 / 受控重置）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../types/alipay'
import {
  LH_FORM_DEFAULTS,
  buildFormItemConfig,
  getFormClasses,
  runFormValidation,
} from './logic'
import type { LhFormItemConfig, LhFormProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/** 子节点 lh-form-item 暴露的方法形态 */
interface LhFormItemNode extends AlipayComponentInstance {
  properties: Record<string, unknown> & { prop: string }
  applyFormItemConfig(config: LhFormItemConfig): void
  validateField(trigger?: string): Promise<string | undefined>
  resetField(): void
}

/** 组件实例（追加本组件自定义方法） */
interface LhFormInstance extends AlipayComponentInstance {
  buildViewState(props: LhFormProps): Record<string, unknown>
  pushFormItemConfig(): void
  getRelationNodes(selector: string): unknown[]
}

/** relations 选择器（相对本组件目录的子组件路径） */
const ITEM_RELATION = '../lh-form-item/lh-form-item'

export function createLhFormOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      model: { type: Object, value: LH_FORM_DEFAULTS.model },
      rules: { type: null, value: LH_FORM_DEFAULTS.rules },
      inline: { type: Boolean, value: LH_FORM_DEFAULTS.inline },
      'label-position': { type: String, value: LH_FORM_DEFAULTS.labelPosition },
      'label-width': { type: null, value: LH_FORM_DEFAULTS.labelWidth },
      'show-message': { type: Boolean, value: LH_FORM_DEFAULTS.showMessage },
    },

    data: {
      classes: [] as string[],
    },

    observers: {
      'model, rules, inline, label-position, label-width, show-message':
        function (this: LhFormInstance) {
          const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
          this.setData({ classes: getFormClasses(props) })
          this.pushFormItemConfig()
        },
    },

    lifetimes: {
      attached(this: LhFormInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        this.setData({ classes: getFormClasses(props) })
      },
    },

    relations: {
      [ITEM_RELATION]: {
        type: 'child',
        // 子节点挂载/卸载后把当前配置下发（兜底：observer 未触发的新增节点）
        linked(this: LhFormInstance) {
          this.pushFormItemConfig()
        },
        unlinked(this: LhFormInstance) {
          this.pushFormItemConfig()
        },
      },
    },

    methods: {
      buildViewState(props: LhFormProps) {
        return { classes: getFormClasses(props) }
      },
      /** 把 model / rules / 标签配置下发给全部已挂载的 form-item */
      pushFormItemConfig(this: LhFormInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhFormProps
        const config = buildFormItemConfig(props)
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        nodes.forEach((node) => node.applyFormItemConfig(config))
      },
      /**
       * 校验全部字段：逐项 await（不短路），聚合「字段 → 错误文案」对象，
       * 发 validate 事件；Promise resolve 空 errors 即全部通过。
       */
      async validate(this: LhFormInstance): Promise<Record<string, string>> {
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        const errors = await runFormValidation(
          nodes.map((node) => ({
            prop: String(node.properties?.prop ?? ''),
            validate: () => node.validateField(),
          })),
        )
        this.triggerEvent('validate', { errors })
        return errors
      },
      /** 校验单个字段（prop 未命中任何 form-item 时 resolve undefined 错误对象） */
      async validateField(
        this: LhFormInstance,
        prop: string,
      ): Promise<Record<string, string>> {
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        const errors = await runFormValidation(
          nodes
            .filter((node) => String(node.properties?.prop ?? '') === prop)
            .map((node) => ({
              prop: String(node.properties?.prop ?? ''),
              validate: () => node.validateField(),
            })),
        )
        this.triggerEvent('validate', { errors })
        return errors
      },
      /** 重置全部字段：逐项触发子节点 resetField（由 item 发 reset 事件） */
      resetFields(this: LhFormInstance) {
        const nodes = this.getRelationNodes(ITEM_RELATION) as LhFormItemNode[]
        nodes.forEach((node) => node.resetField())
        this.triggerEvent('reset', {})
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhFormOptions())
}
