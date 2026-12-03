/**
 * lh-backtop 组件逻辑胶水（引 share core 纯函数）
 *
 * 【契约】与各端 BackTop props 对齐：visibility-height / duration / target /
 * scroll-top / height / right / bottom；事件 click。share 的
 * isBackTopVisible / getBackTopClassNames / LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT
 * 是真源。
 *
 * 【端上整体替换】share core backtop/logic 的滚动目标解析 / 滚动读取 /
 * 回顶动作 / scrollend 探测四组实现直连浏览器 DOM 全局（querySelector /
 * 平滑滚动 API / 减弱动态效果媒体查询），小程序无 DOM，端上整体替换：
 * - **删除不引**：本文件不 import 上述四组函数，也不出现任何浏览器全局
 *   引用（spec 反向断言）。滚动输入改为端上事件纯数字：
 *   - `target="page"`（默认）：使用方页面 onPageScroll 回写 `scroll-top` prop；
 *   - `target="scroll-view"`：组件接管滚动内容（自带 scroll-view），内部
 *     onScroll 的 detail.scrollTop 驱动可见性，回顶用组件内 setData
 *     scroll-top（scroll-with-animation 平滑）。
 * - **回顶动作**：page 模式 `my.pageScrollTo({ scrollTop: 0, duration })`
 *   （组件层调用）；减弱动态效果判定在端上不存在，视觉降级统一由
 *   `duration` prop 表达（duration: 0 即立即跳转）。
 * - share 的 `.lh-backtop-fade-*` 过渡类是 Vue transition 语义，端上显隐
 *   用 a:if（无过渡），不引该 BEM。
 * - share 样式只给 `position: fixed` 不给偏移量，端上补 right / bottom 内联
 *   style（AGENTS 五「AXML 类名纪律」：偏移不由自造 class 承载）。
 */
import {
  LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT,
  getBackTopClassNames,
  isBackTopVisible,
} from '@lh-ui/share/lib/core/backtop/logic'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'
import { styleToString } from '../../utils/props'

/** lh-backtop 组件的属性 */
export interface LhBackTopProps {
  /** 可见阈值 px（滚动距离 >= 阈值才显示按钮，share 纯函数消费） */
  visibilityHeight: number
  /** 回顶动画时长 ms（page 模式喂 my.pageScrollTo.duration；scroll-view 模式 scroll-with-animation 由容器接管） */
  duration: number
  /** 滚动目标：page 页面级滚动 / scroll-view 组件内接管滚动内容 */
  target: string
  /** page 模式的当前页面 scrollTop（使用方 onPageScroll 回写；scroll-view 模式忽略） */
  scrollTop: number
  /** scroll-view 模式的容器高度（纯数字补 px；scroll-view 无显式高度不滚动） */
  height: string | number | undefined
  /** 距视口右边距离 px（share 样式未给偏移，内联 style 补） */
  right: number
  /** 距视口底部距离 px */
  bottom: number
}

/** 默认值与各端 withDefaults 对齐（阈值取 share 常量真源） */
export const LH_BACKTOP_DEFAULTS: LhBackTopProps = {
  visibilityHeight: LH_BACKTOP_VISIBILITY_HEIGHT_DEFAULT,
  duration: 300,
  target: 'page',
  scrollTop: 0,
  height: undefined,
  right: 20,
  bottom: 20,
}

/** 根类名（share getBackTopClassNames 真源） */
export function getBackTopClasses(visible: boolean): string[] {
  return getBackTopClassNames({ visible })
}

/** 是否组件内接管滚动（target === 'scroll-view'） */
export function isBackTopScrollViewMode(props: LhBackTopProps): boolean {
  return props.target === 'scroll-view'
}

/** 可见性判定（share isBackTopVisible 真源：scrollTop >= visibilityHeight） */
export function isBackTopButtonVisible(props: LhBackTopProps, scrollTop: number): boolean {
  return isBackTopVisible(scrollTop, props.visibilityHeight)
}

/** 按钮内联 style：share 只有 position:fixed 无定位偏移，端上补 right/bottom */
export function getBackTopButtonStyle(props: LhBackTopProps): string {
  return styleToString({ right: `${props.right}px`, bottom: `${props.bottom}px` })
}

/**
 * scroll-view 模式容器 style（高度归一：纯数字 / 无单位数字串补 px，
 * 其余串原样透传；未传高度返回空串——此时 scroll-view 不滚动，属使用方配置缺失）。
 */
export function getBackTopScrollStyle(props: LhBackTopProps): string {
  if (props.height == null) return ''
  const value = typeof props.height === 'number' ? `${props.height}px` : props.height.trim()
  const size = /^\d+(\.\d+)?$/.test(value) ? `${value}px` : value
  return styleToString({ height: size })
}

/**
 * 回顶按钮的 aria 属性包（share core 无 backtop 专属 aria，端侧轻量纯函数）：
 * role=button + aria-label（语言包 backtop.label 真源）。
 *
 * 【登记】回顶按钮是纯图标（↑ 字符）节点，无可见文案，可达名称必须由
 * aria-label 提供；按钮显隐由 visible 修饰类承载，不输出 aria-hidden
 * （a:if 已保证不可见态不渲染）。
 */
export interface LhBackTopAria {
  role: string
  label: string
}

export function getBackTopAriaFields(): LhBackTopAria {
  return {
    role: 'button',
    label: lhlocale.t('backtop.label', '返回顶部'),
  }
}
