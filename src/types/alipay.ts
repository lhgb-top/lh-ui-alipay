/**
 * 支付宝小程序 Component 构造器最小类型声明
 *
 * 本仓是原生小程序仓，不引入任何第三方框架或小程序类型包（零依赖约束），
 * 只声明本仓组件实际用到的 Component options 子集。
 * `Component` 是小程序运行时的全局函数，d.ts 里 declare 即可，
 * tsc 编译期不需要真实实现。
 *
 * 【平台差异登记】与微信 wxapp 端的 types/wx.ts 对比：
 * - 支付宝 Component 同样支持 properties / observers / lifetimes / methods /
 *   triggerEvent / setData，形态一致；
 * - `options` 里支付宝同样支持 multipleSlots / addGlobalClass / styleIsolation；
 * - **支付宝没有 virtualHost**（wxapp 的布局组件用它让宿主节点虚拟化），
 *   本仓布局组件的宿主节点是真实节点，grid 定位的差异见各布局组件登记；
 * - 事件对象形态有差异（detail 字段名不同），见 WxBaseEvent 对应的 AlipayEvent。
 */

/** properties 单项声明 */
export interface AlipayPropertyOption {
  type?: StringConstructor | NumberConstructor | BooleanConstructor | ObjectConstructor | ArrayConstructor | null
  value?: unknown
  optionalTypes?: string[]
}

/** 事件回调参数（支付宝事件 detail 与微信形态基本一致，逐组件实测登记） */
export interface AlipayEventDetail {
  /** 事件来源（button 的开放能力回调用得上） */
  source?: string
}

export interface AlipayBaseEvent<T = Record<string, unknown>> {
  type: string
  detail?: T & AlipayEventDetail
  target?: { dataset?: Record<string, unknown> }
  currentTarget?: { dataset?: Record<string, unknown> }
}

/** 组件实例 this 上可用的部分接口（用到的才声明） */
export interface AlipayComponentInstance {
  data: Record<string, unknown>
  properties: Record<string, unknown>
  setData(data: Record<string, unknown>, callback?: () => void): void
  triggerEvent(name: string, detail?: Record<string, unknown>, options?: Record<string, unknown>): void
  createSelectorQuery(): unknown
}

/**
 * 组件方法 / observers / 生命周期的统一函数类型。
 *
 * 故意宽松（this: any、...args: any[]）：各组件方法的 this 与事件参数形态各异，
 * 收紧反而要到处 as，背离「逻辑层可单测」的初衷（工厂函数导出后 vitest 直接消费）。
 */
export interface AlipayComponentOptions {
  options?: {
    multipleSlots?: boolean
    addGlobalClass?: boolean
    styleIsolation?: 'shared' | 'isolated' | 'apply-shared'
  }
  externalClasses?: string[]
  relations?: Record<string, unknown>
  properties?: Record<string, AlipayPropertyOption>
  data?: Record<string, unknown>
  /** observers 的字段监听键（逗号分隔多字段）与 handler；this 宽松见类注释 */
  observers?: Record<string, (...args: unknown[]) => unknown>
  lifetimes?: {
    attached?(this: AlipayComponentInstance): void
    detached?(this: AlipayComponentInstance): void
    ready?(this: AlipayComponentInstance): void
  }
  /** 方法表；this 各组件自定义接口，故参数与 this 一律宽松（类注释同款理由） */
   
  methods?: Record<string, (...args: any[]) => any>
}
