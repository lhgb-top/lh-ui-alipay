/**
 * lh-form-item 逻辑层单测（share core form 契约的字段侧包装）
 *
 * share core form 模块含 form-item 逻辑（getFormFieldValue / validateFormField），
 * 本仓据此拆出 lh-form / lh-form-item 两目录——本文件覆盖字段侧：
 * 取值 / 规则合并 / trigger 过滤 / 异步校验 / 标签视图。
 */
import { describe, expect, it } from 'vitest'
import {
  LH_FORM_ITEM_CONFIG_DEFAULTS,
  LH_FORM_ITEM_DEFAULTS,
  buildFormItemView,
  filterRulesByTrigger,
  getFormItemAriaFields,
  getFormItemClasses,
  getFormItemErrorId,
  getFormItemLabelStyleText,
  getItemFieldValue,
  getMergedRules,
  isRequiredStar,
  resolveLabelPosition,
  resolveLabelWidth,
  shouldShowMessage,
  validateItemField,
} from '../../src/components/lh-form-item/logic'
import type { LhFormItemProps } from '../../src/components/lh-form-item/logic'
import type { LhFormItemConfig } from '../../src/components/lh-form/logic'
import type { LhFormRule } from '@lh-ui/share/lib/core/form/types'

const base: LhFormItemProps = { ...LH_FORM_ITEM_DEFAULTS, prop: 'name' }
const config: LhFormItemConfig = { ...LH_FORM_ITEM_CONFIG_DEFAULTS }

describe('lh-form-item logic', () => {
  it('默认值与 LH_FORM_ITEM_DEFAULTS 一致', () => {
    expect(LH_FORM_ITEM_DEFAULTS.prop).toBe('')
    expect(LH_FORM_ITEM_DEFAULTS.rules).toEqual([])
    expect(LH_FORM_ITEM_DEFAULTS.required).toBe(false)
    expect(LH_FORM_ITEM_DEFAULTS.showMessage).toBe(true)
  })

  it('字段取值（share getFormFieldValue 真源）：value prop 优先，否则按 prop 路径', () => {
    const withModel: LhFormItemConfig = { ...config, model: { name: 'lh', user: { age: 3 } } }
    expect(getItemFieldValue({ ...base }, withModel)).toBe('lh')
    expect(getItemFieldValue({ ...base, prop: 'user.age' }, withModel)).toBe(3)
    expect(getItemFieldValue({ ...base, prop: 'missing' }, withModel)).toBeUndefined()
    // value prop 优先（无父 form 的独立用法）
    expect(getItemFieldValue({ ...base, value: 'direct' }, withModel)).toBe('direct')
    expect(getItemFieldValue({ ...base, value: 0 }, withModel)).toBe(0)
  })

  it('规则合并：item rules 优先，空数组回退 form 级 rules[prop]', () => {
    const rules: LhFormRule[] = [{ required: true }]
    const withRules: LhFormItemConfig = {
      ...config,
      rules: { name: rules, other: [{ type: 'email' }] },
    }
    expect(getMergedRules({ ...base }, withRules)).toEqual(rules)
    // item 自己的规则（哪怕只有一条）优先于 form 级
    expect(
      getMergedRules({ ...base, rules: [{ type: 'number' }] }, withRules),
    ).toEqual([{ type: 'number' }])
    // 无 form 级 rules 时回退空
    expect(getMergedRules({ ...base }, config)).toEqual([])
  })

  it('必填红星：required prop 或任一生效规则声明 required', () => {
    expect(isRequiredStar({ ...base }, [{ required: true }])).toBe(true)
    expect(isRequiredStar({ ...base, required: true }, [])).toBe(true)
    expect(isRequiredStar({ ...base }, [{ type: 'email' }])).toBe(false)
  })

  it('trigger 过滤（share LhFormRule.trigger 由 UI 层解释）', () => {
    const rules: LhFormRule[] = [
      { required: true, trigger: 'blur' },
      { type: 'email', trigger: 'change' },
      { min: 3 },
    ]
    expect(filterRulesByTrigger(rules, undefined)).toEqual(rules)
    expect(filterRulesByTrigger(rules, 'blur')).toEqual([
      { required: true, trigger: 'blur' },
      { min: 3 },
    ])
    expect(filterRulesByTrigger(rules, 'change')).toEqual([
      { type: 'email', trigger: 'change' },
      { min: 3 },
    ])
  })

  it('必填校验：空值 + required 规则 → 语言包 form.required 文案', async () => {
    const error = await validateItemField(
      { ...base, rules: [{ required: true }] },
      { ...config, model: { name: '' } },
    )
    expect(error).toBe('此项为必填')
  })

  it('必填校验：非空值通过，无 required 规则时空值也通过', async () => {
    expect(
      await validateItemField({ ...base, rules: [{ required: true }] }, {
        ...config,
        model: { name: 'lh' },
      }),
    ).toBeUndefined()
    expect(
      await validateItemField({ ...base, rules: [{ type: 'email' }] }, {
        ...config,
        model: { name: '' },
      }),
    ).toBeUndefined()
  })

  it('内置规则（share validateFormField 真源）：type / pattern / 长度', async () => {
    expect(
      await validateItemField({ ...base, rules: [{ type: 'email' }] }, {
        ...config,
        model: { name: 'not-email' },
      }),
    ).toBe('invalid email format')
    expect(
      await validateItemField({ ...base, rules: [{ pattern: '^lh' }] }, {
        ...config,
        model: { name: 'lhf' },
      }),
    ).toBeUndefined()
    expect(
      await validateItemField({ ...base, rules: [{ min: 3 }] }, {
        ...config,
        model: { name: 'ab' },
      }),
    ).toBe('invalid value')
  })

  it('自定义 message 覆盖兜底文案', async () => {
    expect(
      await validateItemField(
        { ...base, rules: [{ required: true, message: '姓名不能为空' }] },
        { ...config, model: { name: '' } },
      ),
    ).toBe('姓名不能为空')
  })

  it('Date / 复合值（非 string / number / array）：pattern 只对字符串生效，type 校验照常', async () => {
    const date = new Date('2026-01-01')
    // 非 string 值：pattern 规则被跳过（不报错）
    expect(
      await validateItemField({ ...base, rules: [{ pattern: '^lh' }] }, {
        ...config,
        model: { name: date },
      }),
    ).toBeUndefined()
    // type: string 下 Date 不达标（plain object 不属于 string）
    expect(
      await validateItemField({ ...base, rules: [{ type: 'string' }] }, {
        ...config,
        model: { name: date },
      }),
    ).toBe('expected a string')
    // Date 值不为「空」（isEmptyValue 只认 undefined/null/''/[]）
    expect(
      await validateItemField({ ...base, rules: [{ required: true }] }, {
        ...config,
        model: { name: date },
      }),
    ).toBeUndefined()
  })

  it('异步 validator（share 异步不短路语义）：thenable 结果被 await', async () => {
    const error = await validateItemField(
      {
        ...base,
        rules: [
          {
            validator: () => Promise.resolve('异步失败'),
          },
        ],
      },
      { ...config, model: { name: 'x' } },
    )
    expect(error).toBe('异步失败')
    expect(
      await validateItemField(
        { ...base, rules: [{ validator: () => Promise.resolve(undefined) }] },
        { ...config, model: { name: 'x' } },
      ),
    ).toBeUndefined()
  })

  it('异步 validator reject（按校验失败处理，取 error.message）', async () => {
    const error = await validateItemField(
      {
        ...base,
        rules: [
          {
            validator: () => Promise.reject(new Error('服务端校验未通过')),
          },
        ],
      },
      { ...config, model: { name: 'x' } },
    )
    expect(error).toBe('服务端校验未通过')
  })

  it('trigger 过滤参与校验：blur 规则在 change 校验时不触发', async () => {
    const error = await validateItemField(
      { ...base, rules: [{ required: true, trigger: 'blur' }] },
      { ...config, model: { name: '' } },
      'change',
    )
    expect(error).toBeUndefined()
    expect(
      await validateItemField(
        { ...base, rules: [{ required: true, trigger: 'blur' }] },
        { ...config, model: { name: '' } },
        'blur',
      ),
    ).toBe('此项为必填')
  })

  it('标签位置归一：item prop > form 下发 > right', () => {
    expect(resolveLabelPosition({ ...base, labelPosition: 'top' }, config)).toBe('top')
    expect(resolveLabelPosition({ ...base }, { ...config, labelPosition: 'left' })).toBe(
      'left',
    )
    expect(resolveLabelPosition({ ...base }, config)).toBe('right')
    expect(resolveLabelPosition({ ...base }, LH_FORM_ITEM_CONFIG_DEFAULTS)).toBe('right')
  })

  it('类名：lh-form-item + --<labelPosition>', () => {
    expect(getFormItemClasses({ ...base, labelPosition: 'top' }, config)).toEqual([
      'lh-form-item',
      'lh-form-item--top',
    ])
    expect(getFormItemClasses({ ...base }, config)[1]).toBe('lh-form-item--right')
  })

  it('标签宽度归一：item prop > form 下发；数字补 px', () => {
    expect(resolveLabelWidth({ ...base, labelWidth: 100 }, config)).toBe(100)
    expect(resolveLabelWidth({ ...base }, { ...config, labelWidth: '6em' })).toBe('6em')
    expect(resolveLabelWidth({ ...base }, config)).toBeUndefined()
    expect(getFormItemLabelStyleText({ ...base, labelWidth: 100 }, config)).toContain(
      'width: 100px;',
    )
    expect(getFormItemLabelStyleText({ ...base }, config)).toBe('')
  })

  it('错误文案展示开关：item 与 form showMessage 同时为真', () => {
    expect(shouldShowMessage({ ...base }, config)).toBe(true)
    expect(shouldShowMessage({ ...base, showMessage: false }, config)).toBe(false)
    expect(shouldShowMessage({ ...base }, { ...config, showMessage: false })).toBe(false)
  })

  it('预计算视图（buildFormItemView）：红星只在有标签时出现，可喂 setData', () => {
    const view = buildFormItemView(
      { ...base, label: '姓名', rules: [{ required: true }] },
      config,
    )
    expect(view.showStar).toBe(true)
    expect(view.classes).toEqual(['lh-form-item', 'lh-form-item--right'])
    const noLabel = buildFormItemView({ ...base, rules: [{ required: true }] }, config)
    expect(noLabel.showStar).toBe(false)
    const plain = buildFormItemView({ ...base, label: '姓名' }, config)
    expect(plain.showStar).toBe(false)
    expect(typeof view.labelStyle).toBe('string')
    // 纯数据形态：无函数 / 无 Date
    expect(typeof view.labelStyle).toBe('string')
    view.classes.forEach((c) => expect(typeof c).toBe('string'))
  })

  it('aria 来自 share getFormFieldAria：aria-required / aria-invalid / aria-describedby 联动', () => {
    // 普通字段：无 aria 输出
    const plain = getFormItemAriaFields({ ...base }, config, '')
    expect(plain.required).toBe(false)
    expect(plain.invalid).toBe(false)
    expect(plain.describedby).toBe('')
    // 必填（required prop 或规则声明）→ aria-required
    const required = getFormItemAriaFields(
      { ...base, required: true },
      config,
      '',
    )
    expect(required.required).toBe(true)
    const ruleRequired = getFormItemAriaFields(
      { ...base, rules: [{ required: true, message: '必填' }] as LhFormRule[] },
      config,
      '',
    )
    expect(ruleRequired.required).toBe(true)
    // 校验失败 → aria-invalid + aria-describedby 指向错误元素（id 同源）
    const invalid = getFormItemAriaFields({ ...base, required: true }, config, '必填')
    expect(invalid.invalid).toBe(true)
    expect(invalid.describedby).toBe(getFormItemErrorId('name'))
    expect(invalid.describedby).toBe(`lh-form-error-name`)
  })
})
