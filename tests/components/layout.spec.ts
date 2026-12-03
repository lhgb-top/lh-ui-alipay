/**
 * lh-layout 逻辑层单测（纯 CSS 容器，share core 无 layout 模块）
 *
 * 类名走 share styles/layout 的 BEM；样式由 build-styles 净化产物挂在
 * lh-layout 上，子组件经 styleIsolation: 'shared' 复用。
 * 【平台差异】支付宝无 virtualHost，宿主是真实节点（AGENTS.md 五.3）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_LAYOUT_DEFAULTS,
  LH_LAYOUT_SECTION_CLASSES,
  getAsideWidthStyle,
  getLayoutClasses,
} from '../../src/components/lh-layout/logic'

describe('lh-layout logic', () => {
  it('默认 direction 为 horizontal', () => {
    expect(LH_LAYOUT_DEFAULTS.direction).toBe('horizontal')
  })

  it('方向类二选一', () => {
    expect(getLayoutClasses({ direction: 'horizontal' })).toEqual([
      'lh-layout',
      'lh-layout--horizontal',
    ])
    expect(getLayoutClasses({ direction: 'vertical' })).toEqual([
      'lh-layout',
      'lh-layout--vertical',
    ])
  })

  it('未知 direction 兜底为垂直（非 horizontal 即 vertical）', () => {
    expect(getLayoutClasses({ direction: 'row' } as never)).toEqual([
      'lh-layout',
      'lh-layout--vertical',
    ])
  })

  it('子区域固定类名与 share BEM 对齐（header / aside / main / footer）', () => {
    expect(LH_LAYOUT_SECTION_CLASSES).toEqual({
      header: 'lh-layout-header',
      aside: 'lh-layout-aside',
      main: 'lh-layout-main',
      footer: 'lh-layout-footer',
    })
  })

  it('aside 宽度内联样式：number 补 px、string 原样', () => {
    expect(getAsideWidthStyle(300)).toBe('width: 300px;')
    expect(getAsideWidthStyle(0)).toBe('width: 0px;')
    expect(getAsideWidthStyle('240px')).toBe('width: 240px;')
    expect(getAsideWidthStyle('25%')).toBe('width: 25%;')
  })

  it('类名与样式输出可直接喂 setData（纯字符串形态）', () => {
    getLayoutClasses({ direction: 'vertical' }).forEach((c) => expect(typeof c).toBe('string'))
    expect(typeof getAsideWidthStyle(200)).toBe('string')
  })
})
