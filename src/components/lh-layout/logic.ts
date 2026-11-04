/**
 * lh-layout 组件逻辑胶水（纯 CSS 容器，share core 无 layout 模块）
 *
 * 【契约】与 plus / uniapp 的 Layout props 对齐：direction。类名走
 * share styles/layout 的 BEM（lh-layout / --horizontal / --vertical 与
 * lh-layout-header/aside/main/footer），样式由 build-styles 净化产物挂在
 * lh-layout 上，子组件经 styleIsolation: 'shared' 复用。
 */

/** layout 组件的属性 */
export interface LhLayoutProps {
  /** 排列方向 */
  direction: 'horizontal' | 'vertical'
}

/** 默认值与 plus 的 withDefaults 一致 */
export const LH_LAYOUT_DEFAULTS: LhLayoutProps = {
  direction: 'horizontal',
}

/** 计算 class 列表 */
export function getLayoutClasses(props: LhLayoutProps): string[] {
  return ['lh-layout', props.direction === 'horizontal' ? 'lh-layout--horizontal' : 'lh-layout--vertical']
}

/** Header / Aside / Main / Footer 的类名（与 share BEM 对齐） */
export const LH_LAYOUT_SECTION_CLASSES = {
  header: 'lh-layout-header',
  aside: 'lh-layout-aside',
  main: 'lh-layout-main',
  footer: 'lh-layout-footer',
} as const

/** Aside 的宽度内联样式（number 视为 px，string 原样） */
export function getAsideWidthStyle(width: number | string): string {
  return `width: ${typeof width === 'number' ? `${width}px` : width};`
}
