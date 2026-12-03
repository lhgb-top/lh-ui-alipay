/**
 * lh-dialog 逻辑层单测（share core dialog 契约的端侧包装）
 *
 * z-index / width / margin-top 等内联样式断言覆盖 styleToString 化后的
 * kebab-case 输出形态（z-index: 2000; 等）。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DIALOG_DEFAULTS,
  canDialogClose,
  getDialogAriaFields,
  getDialogClasses,
  getDialogContentStyle,
} from '../../src/components/lh-dialog/logic'
import type { LhDialogProps } from '../../src/components/lh-dialog/logic'
import { getLhConfig } from '../../src/config-provider/config'

const base: LhDialogProps = { ...LH_DIALOG_DEFAULTS }

describe('lh-dialog logic', () => {
  it('默认值与 LH_DIALOG_DEFAULTS 一致', () => {
    expect(LH_DIALOG_DEFAULTS.visible).toBe(false)
    expect(LH_DIALOG_DEFAULTS.title).toBe('')
    expect(LH_DIALOG_DEFAULTS.width).toBeUndefined()
    expect(LH_DIALOG_DEFAULTS.top).toBeUndefined()
    expect(LH_DIALOG_DEFAULTS.lockScroll).toBe(true)
    expect(LH_DIALOG_DEFAULTS.closeOnClickModal).toBe(true)
    expect(LH_DIALOG_DEFAULTS.closeOnPressEscape).toBe(true)
    expect(LH_DIALOG_DEFAULTS.position).toBe('center')
    expect(LH_DIALOG_DEFAULTS.zIndex).toBeUndefined()
  })

  it('canClose 走 share 契约（modalClick 由 closeOnClickModal 控制）', () => {
    expect(canDialogClose(base, 'modalClick')).toBe(true)
    expect(canDialogClose({ ...base, closeOnClickModal: false }, 'modalClick')).toBe(false)
    // 小程序无 ESC 键，escape 原因恒按声明值返回（端上忽略）
    expect(canDialogClose(base, 'escape')).toBe(true)
    expect(canDialogClose({ ...base, closeOnPressEscape: false }, 'escape')).toBe(false)
    // escape 开关不影响 modalClick
    expect(
      canDialogClose({ ...base, closeOnPressEscape: false }, 'modalClick'),
    ).toBe(true)
  })

  it('类名：visible 驱动 --visible（share getDialogPopperClass 真源）', () => {
    expect(getDialogClasses(base)).toEqual(['lh-dialog__popper'])
    expect(getDialogClasses({ ...base, visible: true })).toEqual([
      'lh-dialog__popper',
      'lh-dialog__popper--visible',
    ])
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex，默认 2000）', () => {
    const fallback = getLhConfig().zIndex
    expect(fallback).toBe(2000)
    expect(getDialogContentStyle(base)).toContain(`z-index: ${fallback};`)
    expect(getDialogContentStyle({ ...base, zIndex: 100 })).toContain('z-index: 100;')
  })

  it('z-index 序列化为 kebab-case 形态（z-index: 2000; 样式文本）', () => {
    const text = getDialogContentStyle({ ...base, zIndex: 2000 })
    expect(text).toContain('z-index: 2000;')
    // zIndex 为 0 时 share getDialogStyle 视为未设置（falsy 不产出声明）
    expect(getDialogContentStyle({ ...base, zIndex: 0 })).not.toContain('z-index:')
  })

  it('width：数值补 px、字符串原样，序列化为 kebab-case', () => {
    expect(getDialogContentStyle({ ...base, width: 400 })).toContain('width: 400px;')
    expect(getDialogContentStyle({ ...base, width: '50%' })).toContain('width: 50%;')
    // 未设 / 空串不产出 width 声明
    expect(getDialogContentStyle({ ...base, width: undefined })).not.toContain('width:')
    expect(getDialogContentStyle({ ...base, width: '' })).not.toContain('width:')
  })

  it('top 仅 position="top" 生效（居中弹窗忽略 top，share getDialogStyle 真源）', () => {
    expect(getDialogContentStyle({ ...base, position: 'top', top: '20vh' })).toContain(
      'margin-top: 20vh;',
    )
    // position 默认 center：top 不生效
    expect(getDialogContentStyle({ ...base, top: '20vh' })).not.toContain('margin-top:')
    // 未设 top 不产出声明
    expect(getDialogContentStyle({ ...base, position: 'top', top: undefined })).not.toContain(
      'margin-top:',
    )
  })

  it('组合样式为合法 CSS 声明序列（setData-ready，无 camelCase 残留）', () => {
    const text = getDialogContentStyle({
      ...base,
      visible: true,
      width: 520,
      top: '15vh',
      position: 'top',
      zIndex: 2020,
    })
    expect(text).toBe('margin-top: 15vh; z-index: 2020; width: 520px;')
    // camelCase 键不得泄漏进 style 字符串
    expect(text).not.toMatch(/[a-z][A-Z]/)
  })

  it('aria 来自 share getDialogAria：role=dialog + aria-modal', () => {
    const aria = getDialogAriaFields()
    expect(aria.role).toBe('dialog')
    expect(aria.modal).toBe(true)
  })
})
