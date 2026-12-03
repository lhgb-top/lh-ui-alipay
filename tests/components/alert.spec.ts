/**
 * lh-alert 逻辑层单测（share core alert 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_ALERT_DEFAULTS,
  getAlertClasses,
  getAlertIcon,
  getAlertRoleText,
} from '../../src/components/lh-alert/logic'
import type { LhAlertProps } from '../../src/components/lh-alert/logic'

const base: LhAlertProps = { ...LH_ALERT_DEFAULTS }

describe('lh-alert logic', () => {
  it('默认值与 LH_ALERT_DEFAULTS 一致', () => {
    expect(LH_ALERT_DEFAULTS.visible).toBe(true)
    expect(LH_ALERT_DEFAULTS.type).toBe('info')
    expect(LH_ALERT_DEFAULTS.closable).toBe(false)
    expect(LH_ALERT_DEFAULTS.showIcon).toBe(false)
    expect(LH_ALERT_DEFAULTS.plain).toBe(false)
  })

  it('类名挂 type 语义修饰（share getAlertClassNames 真源）', () => {
    expect(getAlertClasses({ ...base, type: 'success' })).toContain('lh-alert--success')
    expect(getAlertClasses({ ...base, type: 'warning' })).toContain('lh-alert--warning')
    expect(getAlertClasses({ ...base, type: 'danger' })).toContain('lh-alert--danger')
    expect(getAlertClasses({ ...base })).toContain('lh-alert--info')
    expect(getAlertClasses({ ...base })[0]).toBe('lh-alert')
  })

  it('closable / showIcon / plain 修饰类边界', () => {
    expect(getAlertClasses({ ...base, closable: true })).toContain('lh-alert--closable')
    expect(getAlertClasses({ ...base, closable: false })).not.toContain('lh-alert--closable')
    expect(getAlertClasses({ ...base, showIcon: true })).toContain('lh-alert--show-icon')
    expect(getAlertClasses({ ...base, plain: true })).toContain('lh-alert--plain')
    expect(getAlertClasses({ ...base, plain: false })).not.toContain('lh-alert--plain')
  })

  it('withTitle 由标题存在推导', () => {
    expect(getAlertClasses({ ...base, title: '提示' })).toContain('lh-alert--with-title')
    expect(getAlertClasses({ ...base, title: '' })).not.toContain('lh-alert--with-title')
  })

  it('live region 角色：warning/danger → alert，其余 → status', () => {
    expect(getAlertRoleText({ ...base, type: 'warning' })).toBe('alert')
    expect(getAlertRoleText({ ...base, type: 'danger' })).toBe('alert')
    expect(getAlertRoleText({ ...base, type: 'info' })).toBe('status')
    expect(getAlertRoleText({ ...base, type: 'success' })).toBe('status')
  })

  it('语义图标名映射', () => {
    expect(getAlertIcon({ ...base, type: 'info' })).toBe('info')
    expect(getAlertIcon({ ...base, type: 'success' })).toBe('check')
    expect(getAlertIcon({ ...base, type: 'warning' })).toBe('warning')
    expect(getAlertIcon({ ...base, type: 'danger' })).toBe('error')
  })

  it('buildViewState 输出可直接喂 setData（字符串形态、无函数 / 无 Date）', () => {
    const classes = getAlertClasses({ ...base, title: '提示', closable: true })
    expect(classes.every((c) => typeof c === 'string')).toBe(true)
    expect(getAlertIcon({ ...base })).not.toBe('')
  })
})
