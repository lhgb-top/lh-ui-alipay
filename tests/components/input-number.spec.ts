/**
 * lh-input-number 逻辑层单测（share core input-number 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_INPUT_NUMBER_DEFAULTS,
  clampInputNumberValue,
  getDisplayText,
  getWrapperClasses,
  isDecreaseDisabled,
  isIncreaseDisabled,
  parseInputNumberText,
  stepInputNumberValue,
} from '../../src/components/lh-input-number/logic'
import type { LhInputNumberProps } from '../../src/components/lh-input-number/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhInputNumberProps = { ...LH_INPUT_NUMBER_DEFAULTS }

describe('lh-input-number logic', () => {
  it('默认值与 LH_INPUT_NUMBER_DEFAULTS 一致（plus 对齐）', () => {
    expect(LH_INPUT_NUMBER_DEFAULTS.value).toBeNull()
    expect(LH_INPUT_NUMBER_DEFAULTS.min).toBe(-Infinity)
    expect(LH_INPUT_NUMBER_DEFAULTS.max).toBe(Infinity)
    expect(LH_INPUT_NUMBER_DEFAULTS.step).toBe(1)
    expect(LH_INPUT_NUMBER_DEFAULTS.precision).toBeUndefined()
    expect(LH_INPUT_NUMBER_DEFAULTS.disabled).toBe(false)
    expect(LH_INPUT_NUMBER_DEFAULTS.controls).toBe(true)
  })

  it('步进（share increment/decrement 真源）：null 时回退 ±step', () => {
    expect(stepInputNumberValue({ ...base, value: null, step: 2 }, 1)).toBe(2)
    expect(stepInputNumberValue({ ...base, value: null, step: 2 }, -1)).toBe(-2)
    expect(stepInputNumberValue({ ...base, value: 3, step: 2 }, 1)).toBe(5)
    expect(stepInputNumberValue({ ...base, value: 3, step: 2 }, -1)).toBe(1)
  })

  it('步进钳制到 [min, max] 内', () => {
    const props: LhInputNumberProps = { ...base, value: 9, min: 0, max: 10, step: 2 }
    expect(stepInputNumberValue(props, 1)).toBe(10)
    expect(stepInputNumberValue({ ...props, value: 1 }, -1)).toBe(0)
  })

  it('precision 按小数位收敛（0.1 + 0.2 不产生浮点尾巴）', () => {
    const props: LhInputNumberProps = { ...base, value: 0.1, step: 0.2, precision: 1 }
    expect(stepInputNumberValue(props, 1)).toBe(0.3)
  })

  it('边界禁用（share shouldDisableIncrement/Decrement 真源）', () => {
    expect(isIncreaseDisabled({ ...base, disabled: true })).toBe(true)
    expect(isDecreaseDisabled({ ...base, disabled: true })).toBe(true)
    expect(isIncreaseDisabled({ ...base, value: 10, max: 10 })).toBe(true)
    expect(isIncreaseDisabled({ ...base, value: 9, max: 10 })).toBe(false)
    expect(isDecreaseDisabled({ ...base, value: 0, min: 0 })).toBe(true)
    expect(isDecreaseDisabled({ ...base, value: 1, min: 0 })).toBe(false)
    // null 值不触发边界禁用（按钮负责把值带回到 ±step）
    expect(isIncreaseDisabled({ ...base, value: null, max: 10 })).toBe(false)
  })

  it('回显文本（share getDisplayValue 真源）：null → 空串（aria/占位简化登记）', () => {
    expect(getDisplayText({ ...base, value: null, placeholder: '请输入' })).toBe('')
    expect(getDisplayText({ ...base, value: 42, placeholder: '请输入' })).toBe('42')
  })

  it('输入文本解析：空串 / 非数值归 null', () => {
    expect(parseInputNumberText('')).toBeNull()
    expect(parseInputNumberText('abc')).toBeNull()
    expect(parseInputNumberText('3.5')).toBe(3.5)
    expect(parseInputNumberText('-2')).toBe(-2)
  })

  it('blur 钳制（share clampValue 真源）：越界值收回边界，null 透传', () => {
    expect(clampInputNumberValue(120, 0, 100)).toBe(100)
    expect(clampInputNumberValue(-5, 0, 100)).toBe(0)
    expect(clampInputNumberValue(50, 0, 100)).toBe(50)
    expect(clampInputNumberValue(null, 0, 100)).toBeNull()
  })

  it('类名：lh-input-number 基类 + 尺寸 / 禁用修饰', () => {
    expect(getWrapperClasses({ ...base })[0]).toBe('lh-input-number')
    expect(getWrapperClasses({ ...base })).toEqual(['lh-input-number'])
    expect(getWrapperClasses({ ...base, size: 'small' })).toContain('lh-input-number--small')
    expect(getWrapperClasses({ ...base, size: 'large' })).toContain('lh-input-number--large')
    // medium 是基础样式，不产出修饰类
    expect(getWrapperClasses({ ...base, size: 'medium' })).not.toContain('lh-input-number--medium')
    expect(getWrapperClasses({ ...base, disabled: true })).toContain('lh-input-number--disabled')
  })

  it('size 优先级：props > ConfigProvider 全局 > medium', () => {
    const origin = getLhConfig().size
    setLhConfig({ size: 'large' })
    try {
      expect(getWrapperClasses({ ...base, size: undefined })).toContain('lh-input-number--large')
      expect(getWrapperClasses({ ...base, size: 'small' })).toContain('lh-input-number--small')
    } finally {
      setLhConfig({ size: origin })
    }
  })

  it('buildViewState 输出为纯数据（可直接喂 setData）', () => {
    expect(typeof getDisplayText({ ...base, value: 7 })).toBe('string')
    expect(getWrapperClasses({ ...base }).every((c) => typeof c === 'string')).toBe(true)
  })
})
