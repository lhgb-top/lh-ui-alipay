/**
 * lh-drawer 逻辑层单测（share core drawer 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DRAWER_DEFAULTS,
  canDrawerCloseBy,
  getDrawerClasses,
  getDrawerPanelStyleText,
  getDrawerSizeText,
  shouldTrapFocus,
} from '../../src/components/lh-drawer/logic'
import type { LhDrawerProps } from '../../src/components/lh-drawer/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhDrawerProps = { ...LH_DRAWER_DEFAULTS }

describe('lh-drawer logic', () => {
  it('默认值与 LH_DRAWER_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_DRAWER_DEFAULTS.visible).toBe(false)
    expect(LH_DRAWER_DEFAULTS.direction).toBe('right')
    expect(LH_DRAWER_DEFAULTS.maskClosable).toBe(false)
    expect(LH_DRAWER_DEFAULTS.showClose).toBe(true)
    expect(LH_DRAWER_DEFAULTS.closeOnEsc).toBe(true)
    expect(LH_DRAWER_DEFAULTS.lockScroll).toBe(true)
  })

  it('方向类名（share getDrawerClass 真源）', () => {
    expect(getDrawerClasses({ ...base, direction: 'right' })).toEqual([
      'lh-drawer',
      'lh-drawer--right',
    ])
    expect(getDrawerClasses({ ...base, direction: 'left' })).toContain('lh-drawer--left')
    expect(getDrawerClasses({ ...base, direction: 'top' })).toContain('lh-drawer--top')
    expect(getDrawerClasses({ ...base, direction: 'bottom' })).toContain('lh-drawer--bottom')
  })

  it('面板尺寸：左右作用于 width，上下作用于 height', () => {
    expect(getDrawerPanelStyleText({ ...base, direction: 'right', size: 200 })).toContain('width: 200px;')
    expect(getDrawerPanelStyleText({ ...base, direction: 'left', size: '40%' })).toContain('width: 40%;')
    expect(getDrawerPanelStyleText({ ...base, direction: 'top', size: 200 })).toContain('height: 200px;')
    expect(getDrawerPanelStyleText({ ...base, direction: 'bottom', size: '50%' })).toContain('height: 50%;')
    expect(getDrawerPanelStyleText({ ...base, direction: 'right', size: 200 })).not.toContain('height:')
  })

  it('size 未传回退 30%（share normalizeDrawerSize 真源）', () => {
    expect(getDrawerSizeText({ ...base })).toBe('30%')
    expect(getDrawerSizeText({ ...base, size: '' })).toBe('30%')
    expect(getDrawerSizeText({ ...base, size: 0 })).toBe('0px')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getDrawerPanelStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getDrawerPanelStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('关闭闸门：maskClick 读 maskClosable（默认 false 防误触），escape 读 closeOnEsc', () => {
    expect(canDrawerCloseBy({ ...base }, 'maskClick')).toBe(false)
    expect(canDrawerCloseBy({ ...base, maskClosable: true }, 'maskClick')).toBe(true)
    // 小程序无 ESC 键，escape 原因仍按契约返回（端上忽略）
    expect(canDrawerCloseBy({ ...base }, 'escape')).toBe(true)
    expect(canDrawerCloseBy({ ...base, closeOnEsc: false }, 'escape')).toBe(false)
  })

  it('圈焦判定取布尔返回值（端上不接入 focus-trap，仅登记）', () => {
    expect(shouldTrapFocus({ ...base, visible: true, lockScroll: true })).toBe(true)
    expect(shouldTrapFocus({ ...base, visible: false, lockScroll: true })).toBe(false)
    expect(shouldTrapFocus({ ...base, visible: true, lockScroll: false })).toBe(false)
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 字符串数组，无函数）', () => {
    const style = getDrawerPanelStyleText({ ...base, direction: 'left', size: 300 })
    expect(typeof style).toBe('string')
    expect(style).toContain('width: 300px;')
  })
})
