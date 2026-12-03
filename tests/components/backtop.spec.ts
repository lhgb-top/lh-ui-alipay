/**
 * lh-backtop 逻辑层单测（share core backtop 契约的端侧包装）
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_BACKTOP_DEFAULTS,
  getBackTopAriaFields,
  getBackTopButtonStyle,
  getBackTopClasses,
  getBackTopScrollStyle,
  isBackTopButtonVisible,
  isBackTopScrollViewMode,
} from '../../src/components/lh-backtop/logic'
import type { LhBackTopProps } from '../../src/components/lh-backtop/logic'

const base: LhBackTopProps = { ...LH_BACKTOP_DEFAULTS }

describe('lh-backtop logic', () => {
  it('默认值与 LH_BACKTOP_DEFAULTS 一致（阈值取 share 常量真源）', () => {
    expect(LH_BACKTOP_DEFAULTS.visibilityHeight).toBe(200)
    expect(LH_BACKTOP_DEFAULTS.duration).toBe(300)
    expect(LH_BACKTOP_DEFAULTS.target).toBe('page')
    expect(LH_BACKTOP_DEFAULTS.scrollTop).toBe(0)
    expect(LH_BACKTOP_DEFAULTS.height).toBeUndefined()
    expect(LH_BACKTOP_DEFAULTS.right).toBe(20)
    expect(LH_BACKTOP_DEFAULTS.bottom).toBe(20)
  })

  it('可见性判定（share isBackTopVisible 真源：scrollTop >= 阈值）', () => {
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: 200 }, 199)).toBe(false)
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: 200 }, 200)).toBe(true)
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: 200 }, 201)).toBe(true)
    // threshold=0：页面顶部即显示（阈值 0 时 scrollTop 0 满足 >=）
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: 0 }, 0)).toBe(true)
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: 0 }, 1000)).toBe(true)
    // 负阈值永远可见
    expect(isBackTopButtonVisible({ ...base, visibilityHeight: -1 }, 0)).toBe(true)
  })

  it('模式判定：target=scroll-view 组件内接管滚动，默认 page', () => {
    expect(isBackTopScrollViewMode({ ...base, target: 'page' })).toBe(false)
    expect(isBackTopScrollViewMode({ ...base, target: 'scroll-view' })).toBe(true)
    expect(isBackTopScrollViewMode(base)).toBe(false)
  })

  it('按钮内联 style：share 只给 position:fixed 无偏移，端上补 right/bottom', () => {
    expect(getBackTopButtonStyle(base)).toBe('right: 20px; bottom: 20px;')
    expect(getBackTopButtonStyle({ ...base, right: 8, bottom: 96 })).toBe('right: 8px; bottom: 96px;')
    expect(getBackTopButtonStyle({ ...base, right: 0, bottom: 0 })).toBe('right: 0px; bottom: 0px;')
  })

  it('scroll-view 容器 style：数字补 px，百分比透传，未传返回空串', () => {
    expect(getBackTopScrollStyle({ ...base, height: 400 })).toBe('height: 400px;')
    expect(getBackTopScrollStyle({ ...base, height: '400' })).toBe('height: 400px;')
    expect(getBackTopScrollStyle({ ...base, height: '50%' })).toBe('height: 50%;')
    expect(getBackTopScrollStyle({ ...base, height: '100vh' })).toBe('height: 100vh;')
    expect(getBackTopScrollStyle({ ...base, height: undefined })).toBe('')
    // 运行时误传 null（类型外）也与 undefined 同样兜底为空串
    expect(getBackTopScrollStyle({ ...base, height: null as unknown as undefined })).toBe('')
  })

  it('类名（share getBackTopClassNames 真源）', () => {
    expect(getBackTopClasses(false)).toEqual(['lh-backtop'])
    expect(getBackTopClasses(true)).toEqual(['lh-backtop', 'lh-backtop--visible'])
  })

  it('logic 层零 DOM 引用且不引 DOM 直连实现（端上整体替换的断言）', () => {
    const source = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/lh-backtop/logic.ts'),
      'utf-8',
    )
    expect(source).not.toMatch(/\bdocument\b/)
    expect(source).not.toMatch(/\bwindow\b/)
    // share 的 DOM 直连函数端上不消费（pageScrollTo / setData 在组件层）
    expect(source).not.toMatch(/resolveScrollTarget/)
    expect(source).not.toMatch(/getScrollTop/)
    expect(source).not.toMatch(/backToTop/)
    expect(source).not.toMatch(/supportsScrollEnd/)
    expect(source).not.toMatch(/matchMedia/)
  })

  it('aria 属性包：role=button + aria-label（语言包 backtop.label 真源）', () => {
    const aria = getBackTopAriaFields()
    expect(aria.role).toBe('button')
    expect(typeof aria.label).toBe('string')
    expect(aria.label.length).toBeGreaterThan(0)
  })
})
