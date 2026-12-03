/**
 * lh-carousel 组件类型（消费 share core/carousel 的页序数学语义）
 *
 * 平台差异（登记）：支付宝原生 AXML 无作用域插槽，页内容由使用方在默认插槽
 * 直写原生 swiper-item（透传形态），页数经 count 传入供自绘 dots——与 web 三端
 * 的「默认插槽多子自动计页」/ uniapp 的 items 数据驱动不同；showArrow 为 web
 * 桌面端形态，本端不渲染。
 */

/** 轮播 Props（与 plus / uniapp 同构；页内容形态见头注释差异登记） */
export interface LhCarouselProps {
  /** 当前页序号（受控；传入后外部负责推进，组件回写 change/input 事件） */
  modelValue: number
  /** 页数（供自绘 dots；页内容在默认插槽直写 swiper-item，运行时无法枚举） */
  count: number
  /** 自动轮播间隔 ms（0 / 不传 = 不自动） */
  autoplay: number
  /** 循环回绕（映射 swiper 的 circular） */
  loop: boolean
  /** 指示器形态：dots 圆点 / none 不渲染 */
  indicator: 'dots' | 'none'
  /** 指示器位置：bottom 文档流 / overlay 叠加内容上 */
  indicatorPosition: 'bottom' | 'overlay'
  /** 高度 px */
  height: number
  /** 显示左右箭头（web 桌面端形态；本端不渲染，仅保留契约位） */
  showArrow: boolean
  /** 禁用（灰化并停用自动轮播） */
  disabled: boolean
  /** 无障碍名称（未传取页码播报文案） */
  ariaLabel: string
}

export const LH_CAROUSEL_DEFAULTS: LhCarouselProps = {
  modelValue: undefined as unknown as number,
  count: 0,
  autoplay: 0,
  loop: true,
  indicator: 'dots',
  indicatorPosition: 'bottom',
  height: 200,
  showArrow: false,
  disabled: false,
  ariaLabel: '',
}
