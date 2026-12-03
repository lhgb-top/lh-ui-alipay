/**
 * 支付宝小程序运行时全局声明
 *
 * `Component` 是小程序运行时注入的全局构造器，本仓 tsconfig 直接编译组件源
 * （不依赖任何第三方小程序类型包，零依赖约束），在此声明其全局类型即可。
 * 本文件**不得**出现顶层 import / export（否则退化为模块，声明不再全局可见）。
 */

declare function Component(options: import('./alipay').AlipayComponentOptions): void

/**
 * 小程序运行时注入的全局 `my` API 对象：只声明本仓组件实际用到的 API 子集
 * （零依赖约束，不引入小程序类型包）。
 *
 * 【平台差异登记】支付宝的图片预览是 `my.previewImage`，其 `current` 参数是
 * **下标（number）**而非微信的 URL 字符串——lh-image 的调用方做了转换；
 * lh-image-preview 薄壳同样以下标传入（经 share resolveImagePreviewIndex
 * 归一）。previewImage 的 success / fail 回调触发时机以支付宝开发者工具
 * 实测为准（风险登记 R3）。
 * 回顶 / 锚点组件用 `my.pageScrollTo` 与 `my.getSystemInfoSync`；
 * `my.createSelectorQuery()` 创建的是**页面作用域**查询（组件实例上的
 * `this.createSelectorQuery()` 只能选组件内部节点，锚点目标是页面级节点，
 * 故锚点测量走全局查询；支持度以支付宝开发者工具实测为准，风险登记 R3）。
 */
declare const my: {
  /**
   * 图片预览（lh-image 的 preview 能力 / lh-image-preview 薄壳的 open 方法；
   * current 为 urls 下标；success / fail 回调由 lh-image-preview 接管，
   * 支持度以开发者工具实测为准 R3）
   */
  previewImage(options: {
    urls: string[]
    current?: number
    success?: () => void
    fail?: (error: unknown) => void
  }): void
  /** 页面滚动（scrollTop 与 selector 二选一；duration 单位 ms） */
  pageScrollTo(options: { scrollTop?: number; selector?: string; duration?: number }): void
  /** 系统信息（视口 windowHeight / windowWidth，固钉模式喂 isAffixFixed 的视口高度） */
  getSystemInfoSync(): { windowWidth?: unknown; windowHeight?: unknown }
  /** 页面作用域节点查询（锚点目标 rect 批量测量） */
  createSelectorQuery(): LhMySelectorQuery
}

/**
 * 支付宝 SelectorQuery 最小类型（只声明本仓用到的链式子集）。
 * 多次 select + boundingClientRect 链式入队后 exec 按入队顺序返回结果数组。
 */
interface LhMySelectorQuery {
  select(selector: string): LhMySelectorQuery
  selectAll(selector: string): LhMySelectorQuery
  boundingClientRect(): LhMySelectorQuery
  /** 节点字段查询（rect / dataset；lh-index-bar 锚点度量取 rect + dataset） */
  fields(options: { rect?: boolean; dataset?: boolean }): LhMySelectorQuery
  'exec'(callback: (result: unknown[]) => void): void
}
