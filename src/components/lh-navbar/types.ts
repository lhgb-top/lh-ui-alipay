/**
 * lh-navbar 组件类型（消费 share core/navbar 契约）
 *
 * API 与原生血脉 D17 的 navbar 对齐（android `LhNavbar`）：title /
 * leftText+leftIcon / rightText+rightIcon / bordered + 占位语义。
 * fixed / placeholder 为纯视图几何（share styles 的 --fixed 修饰与
 * `__placeholder` 44px 占位块），端上不持有额外状态。
 *
 * 【平台差异（登记）】`placeholder` 为「默认跟随 fixed」三态语义
 * （true / false / 未传），小程序 property 的 Boolean 值不宜用 undefined
 * 编码三态，故 placeholder 声明为 `type: null`（任意类型），未传 =
 * undefined → resolveNavbarProps 内 `?? fixed` 兜底；显式传 false 才
 * 关闭占位（与 String 型 '' 哨兵同款的端上编码差异，见组件头注释）。
 */

/** Navbar Props（与 plus / uniapp / wxapp 同构；alipay props 可选即未传） */
export interface LhNavbarProps {
  /** 中间标题 */
  title?: string
  /** 左侧按钮文字（与 leftIcon 可同显） */
  leftText?: string
  /** 左侧图标名 */
  leftIcon?: string
  /** 右侧按钮文字（与 rightIcon 可同显） */
  rightText?: string
  /** 右侧图标名 */
  rightIcon?: string
  /** 底部分隔线（默认 true，对齐原生 navbar 令牌） */
  bordered?: boolean
  /** 固定顶部 */
  fixed?: boolean
  /** fixed 时占位防塌陷（默认同 fixed；显式 false 关闭） */
  placeholder?: boolean
}

/**
 * 默认值（properties 与单测的对齐基准）
 *
 * bordered 与 share 的 LH_NAVBAR_DEFAULTS 逐键同值（spec 反向断言）；
 * placeholder 为三态键，端侧常量恒 undefined（未传 = 跟随 fixed），
 * registry 扫描按「未设置哨兵」跳过比较（见 registry.spec 口径）。
 */
export const LH_NAVBAR_DEFAULTS: Required<Pick<LhNavbarProps, 'bordered' | 'fixed'>> &
  Pick<LhNavbarProps, 'title' | 'leftText' | 'leftIcon' | 'rightText' | 'rightIcon' | 'placeholder'> = {
  title: '',
  leftText: '',
  leftIcon: '',
  rightText: '',
  rightIcon: '',
  bordered: true,
  fixed: false,
  placeholder: undefined,
}
