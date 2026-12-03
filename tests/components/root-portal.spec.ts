/**
 * lh-root-portal 逻辑层单测（弹层承载基建）
 */
import { describe, expect, it } from 'vitest'
import {
  getPortalStyle,
  LH_ROOT_PORTAL_DEFAULTS,
} from '../../src/components/lh-root-portal/logic'
import { nextLhZIndex, resetLhZIndex } from '../../src/utils/overlay'

describe('lh-root-portal logic', () => {
  it('默认值：zIndex 0 为「自动分配」哨兵', () => {
    expect(LH_ROOT_PORTAL_DEFAULTS.zIndex).toBe(0)
  })

  it('容器内联样式：fixed 全屏 + 指针穿透 + z-index', () => {
    const style = getPortalStyle(2001)
    expect(style).toContain('position: fixed;')
    expect(style).toContain('top: 0;')
    expect(style).toContain('width: 100%;')
    expect(style).toContain('height: 100%;')
    expect(style).toContain('pointer-events: none;')
    expect(style).toContain('z-index: 2001;')
  })

  it('nextLhZIndex 自 2000 起递增（与 wxapp / uniapp 同基数，reset 仅测试用）', () => {
    resetLhZIndex()
    expect(nextLhZIndex()).toBe(2001)
    expect(nextLhZIndex()).toBe(2002)
    resetLhZIndex()
    expect(nextLhZIndex()).toBe(2001)
  })
})
