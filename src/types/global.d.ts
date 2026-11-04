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
 * **下标（number）**而非微信的 URL 字符串——lh-image 的调用方做了转换。
 */
declare const my: {
  /** 图片预览（lh-image 的 preview 能力；current 为 urls 下标） */
  previewImage(options: { urls: string[]; current?: number }): void
}
