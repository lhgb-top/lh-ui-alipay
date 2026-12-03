/**
 * lh-form 逻辑层单测（share core form 契约的容器侧包装）
 *
 * share 的 form 核心模块是「form + form-item」合一的纯函数集，本组件只承载
 * 容器与编排，单测覆盖类名 / 配置下发 / 规则索引 / 聚合校验编排。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_FORM_DEFAULTS,
  buildFormItemConfig,
  getFieldRules,
  getFormClasses,
  runFormValidation,
} from '../../src/components/lh-form/logic'
import type { LhFormFieldValidator, LhFormProps } from '../../src/components/lh-form/logic'
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'

const base: LhFormProps = { ...LH_FORM_DEFAULTS }

describe('lh-form logic', () => {
  it('默认值与 LH_FORM_DEFAULTS 一致（plus 对齐）', () => {
    expect(LH_FORM_DEFAULTS.model).toEqual({})
    expect(LH_FORM_DEFAULTS.rules).toBeUndefined()
    expect(LH_FORM_DEFAULTS.inline).toBe(false)
    expect(LH_FORM_DEFAULTS.labelPosition).toBe('right')
    expect(LH_FORM_DEFAULTS.labelWidth).toBeUndefined()
    expect(LH_FORM_DEFAULTS.showMessage).toBe(true)
  })

  it('类名（share styles/form 的 BEM）：lh-form 基类 + --inline', () => {
    expect(getFormClasses({ ...base })).toEqual(['lh-form'])
    expect(getFormClasses({ ...base, inline: true })).toContain('lh-form--inline')
  })

  it('下发配置（buildFormItemConfig）：form props 视图直传', () => {
    const props: LhFormProps = {
      ...base,
      model: { name: 'lh' },
      rules: { name: [{ required: true }] },
      labelWidth: 80,
      labelPosition: 'top',
      showMessage: false,
    }
    expect(buildFormItemConfig(props)).toEqual({
      model: { name: 'lh' },
      rules: { name: [{ required: true }] },
      labelWidth: 80,
      labelPosition: 'top',
      showMessage: false,
    })
  })

  it('字段规则索引（getFieldRules）：未命中返回空数组', () => {
    const rules: Record<string, LhFormRule[]> = { name: [{ required: true }] }
    expect(getFieldRules(rules, 'name')).toEqual([{ required: true }])
    expect(getFieldRules(rules, 'missing')).toEqual([])
    expect(getFieldRules(undefined, 'name')).toEqual([])
  })

  it('聚合校验（runFormValidation）：不短路，收集全部错误文案', async () => {
    const validators: LhFormFieldValidator[] = [
      { prop: 'name', validate: async () => '必填' },
      { prop: 'age', validate: async () => undefined },
      { prop: 'email', validate: async () => '格式错误' },
    ]
    const errors = await runFormValidation(validators)
    expect(errors).toEqual({ name: '必填', email: '格式错误' })
    expect(Object.keys(errors)).toHaveLength(2)
  })

  it('聚合校验全部通过时返回空对象', async () => {
    const errors = await runFormValidation([
      { prop: 'name', validate: async () => undefined },
    ])
    expect(errors).toEqual({})
  })

  it('聚合校验对空字段列表返回空对象', async () => {
    expect(await runFormValidation([])).toEqual({})
  })
})
