/**
 * lh-layout 家族属性类型（Header / Aside / Main / Footer 复用本文件）
 */
export type { LhLayoutProps } from './logic'
export {
  getLayoutClasses,
  getAsideWidthStyle,
  LH_LAYOUT_DEFAULTS,
  LH_LAYOUT_SECTION_CLASSES,
} from './logic'

/** Header / Main / Footer 共用 props */
export interface LhLayoutSectionProps {
  /** 自定义类名合并入口（页面级覆写场景；一般用 addGlobalClass 即可） */
  extraClass?: string
}

/** Aside props */
export interface LhLayoutAsideProps extends LhLayoutSectionProps {
  /** 侧栏宽度（number 视为 px） */
  width?: number | string
}
