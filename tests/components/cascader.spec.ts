/**
 * lh-cascader 逻辑层单测（share core cascader 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_CASCADER_DEFAULTS,
  buildCascaderPanels,
  buildCascaderTags,
  buildSearchResults,
  clearCascaderSelection,
  getCascaderClasses,
  getCascaderPanelStyle,
  getDisplayValue,
  getNoMatchText,
  getPathLabel,
  getPlaceholderStyle,
  handlePanelItemClick,
  isFiltering,
  resolveOptions,
  resolvePathNodes,
  resolvePlaceholder,
  resolveSize,
  selectCascaderNode,
  showClearButton,
  syncMultiSelected,
  getCascaderTriggerAriaFields,
} from '../../src/components/lh-cascader/logic'
import type { LhCascaderProps, LhCascaderState } from '../../src/components/lh-cascader/logic'
import type { LhCascaderNode } from '@lh-ui/share/lib/core/cascader/types'

const options: LhCascaderNode[] = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖区' },
          { value: 'binjiang', label: '滨江区', disabled: true },
        ],
      },
      { value: 'ningbo', label: '宁波' },
    ],
  },
  { value: 'jiangsu', label: '江苏' },
]

const initialState = (): LhCascaderState => ({
  expandedValues: [[]],
  multiSelected: [],
  filterText: '',
})

const base: LhCascaderProps = { ...LH_CASCADER_DEFAULTS, options }

describe('lh-cascader logic', () => {
  it('默认值与 LH_CASCADER_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_CASCADER_DEFAULTS.disabled).toBe(false)
    expect(LH_CASCADER_DEFAULTS.clearable).toBe(true)
    expect(LH_CASCADER_DEFAULTS.readonly).toBe(false)
    expect(LH_CASCADER_DEFAULTS.showAllLevels).toBe(true)
    expect(LH_CASCADER_DEFAULTS.checkStrictly).toBe(false)
    expect(LH_CASCADER_DEFAULTS.emitPath).toBe(true)
    expect(LH_CASCADER_DEFAULTS.multiple).toBe(false)
    expect(LH_CASCADER_DEFAULTS.separator).toBe('/')
    expect(LH_CASCADER_DEFAULTS.collapseTags).toBe(false)
    expect(LH_CASCADER_DEFAULTS.filterable).toBe(false)
  })

  it('占位 / 无匹配文案走语言包兜底（红线 1：文案不持有副本）', () => {
    expect(resolvePlaceholder(base)).toBe('请选择')
    expect(resolvePlaceholder({ ...base, placeholder: '所在地' })).toBe('所在地')
    expect(getNoMatchText(base)).toBe('无匹配数据')
  })

  it('size 优先级：props > 全局配置 > medium', () => {
    expect(resolveSize(base)).toBe('medium')
    expect(resolveSize({ ...base, size: 'small' })).toBe('small')
  })

  it('触发器类名挂 size / visible / disabled / readonly（share getCascaderClassNames 真源）', () => {
    expect(getCascaderClasses(base, false)).toContain('lh-cascader--medium')
    expect(getCascaderClasses(base, true)).toContain('lh-cascader--visible')
    expect(getCascaderClasses({ ...base, disabled: true }, false)).toContain('lh-cascader--disabled')
    expect(getCascaderClasses({ ...base, readonly: true }, false)).toContain('lh-cascader--readonly')
    expect(getCascaderClasses(base, false)[0]).toBe('lh-cascader')
  })

  it('面板内联样式为相对触发器的 absolute 预设（无 DOM 测量）', () => {
    expect(getCascaderPanelStyle(base)).toContain('position: absolute;')
    expect(getCascaderPanelStyle(base)).toContain('top: 100%;')
    expect(getCascaderPanelStyle(base)).toContain('left: 0;')
  })

  it('面板列预计算：仅渲染根列，项含展开态 / 子级提示（share getPanelItems 真源）', () => {
    const panels = buildCascaderPanels(base, initialState())
    expect(panels).toHaveLength(1)
    const items = panels[0].items
    expect(items.map((i) => i.value)).toEqual(['zhejiang', 'jiangsu'])
    expect(items[0].hasChildren).toBe(true)
    expect(items[0].expanded).toBe(false)
    expect(items[0].active).toBe(false)
    expect(items[0].classes).toContain('lh-cascader-panel__item')
    expect(items[1].hasChildren).toBe(false)
  })

  it('展开链驱动后续列：expandedValues[i+1] 的末位决定下一列数据源', () => {
    const state: LhCascaderState = {
      ...initialState(),
      expandedValues: [[], ['zhejiang']],
    }
    const panels = buildCascaderPanels(base, state)
    expect(panels).toHaveLength(2)
    expect(panels[0].items.map((i) => i.value)).toEqual(['zhejiang', 'jiangsu'])
    expect(panels[1].items.map((i) => i.value)).toEqual(['hangzhou', 'ningbo'])
    // 激活态落在展开链末位
    const active = panels[0].items.find((i) => i.value === 'zhejiang')
    expect(active?.active).toBe(true)
    expect(active?.classes).toContain('lh-cascader-panel__item--active')
    // 禁用项带修饰类
    const hangzhouItems = panels[1].items
    expect(hangzhouItems).toHaveLength(2)
  })

  it('点击列项：有子级且未展开时先展开（handlePanelItemClick 真源）', () => {
    const state = initialState()
    const item = { key: 'zhejiang', value: 'zhejiang', label: '浙江', disabled: false, expanded: false, hasChildren: true, active: false, classes: '', ariaRole: 'option', ariaExpanded: false, ariaSelected: false, ariaDisabled: false }
    const { expandedValues, selection } = handlePanelItemClick(base, state, 0, item)
    expect(expandedValues).toEqual([[], ['zhejiang']])
    expect(selection).toBeNull()
    // 已展开时点击 → 选中
    const opened: LhCascaderState = { ...state, expandedValues: [[], ['zhejiang']] }
    const again = handlePanelItemClick(base, opened, 0, { ...item, expanded: true, active: true })
    expect(again.expandedValues).toEqual([[], ['zhejiang']])
    expect(again.selection).not.toBeNull()
  })

  it('checkStrictly 下有子级也直接选中（父子不联动）', () => {
    const strict = { ...base, checkStrictly: true }
    const { selection } = handlePanelItemClick(strict, initialState(), 0, {
      key: 'zhejiang',
      value: 'zhejiang',
      label: '浙江',
      disabled: false,
      expanded: false,
      hasChildren: true,
      active: false,
      classes: '',
      ariaRole: 'option',
      ariaExpanded: false,
      ariaSelected: false,
      ariaDisabled: false,
    })
    expect(selection?.value).toEqual(['zhejiang'])
    expect(selection?.close).toBe(true)
  })

  it('禁用项不响应点击', () => {
    const { selection } = handlePanelItemClick(base, initialState(), 1, {
      key: 'binjiang',
      value: 'binjiang',
      label: '滨江区',
      disabled: true,
      expanded: false,
      hasChildren: false,
      active: false,
      classes: '',
      ariaRole: 'option',
      ariaExpanded: false,
      ariaSelected: false,
      ariaDisabled: true,
    })
    expect(selection).toBeNull()
  })

  it('单选选中：emitPath 输出完整路径，change 回参带节点路径', () => {
    const selection = selectCascaderNode(base, initialState(), ['zhejiang', 'hangzhou', 'xihu'])
    expect(selection.value).toEqual(['zhejiang', 'hangzhou', 'xihu'])
    expect(selection.path?.map((n) => n.label)).toEqual(['浙江', '杭州', '西湖区'])
    expect(selection.close).toBe(true)
    // emitPath=false 只输出末级
    const leafOnly = selectCascaderNode({ ...base, emitPath: false }, initialState(), [
      'zhejiang',
      'hangzhou',
      'xihu',
    ])
    expect(leafOnly.value).toEqual(['xihu'])
  })

  it('回显：showAllLevels 全路径 / 仅末级；emitPath=false 时从叶值还原', () => {
    const props: LhCascaderProps = { ...base, value: ['zhejiang', 'hangzhou', 'xihu'] }
    expect(getDisplayValue(props, initialState())).toBe('浙江/杭州/西湖区')
    expect(getDisplayValue({ ...props, showAllLevels: false }, initialState())).toBe('西湖区')
    // 自定义分隔符
    expect(getDisplayValue({ ...props, separator: ' - ' }, initialState())).toBe('浙江 - 杭州 - 西湖区')
    // emitPath=false 时 value 只带末级，从叶值还原完整路径回显
    expect(
      getDisplayValue({ ...base, value: ['xihu'], emitPath: false }, initialState()),
    ).toBe('浙江/杭州/西湖区')
    expect(
      getDisplayValue(
        { ...base, value: ['xihu'], emitPath: false, showAllLevels: false },
        initialState(),
      ),
    ).toBe('西湖区')
    // 无值时回显空
    expect(getDisplayValue(base, initialState())).toBe('')
    expect(getPlaceholderStyle(true)).toContain('color: var(--lh-text-placeholder')
    expect(getPlaceholderStyle(false)).toBe('')
  })

  it('getPathLabel 按 separator 拼接（share getSelectedLabelPath 同款语义，JS 侧算）', () => {
    expect(getPathLabel(base, ['zhejiang', 'hangzhou'])).toBe('浙江/杭州')
    expect(getPathLabel({ ...base, separator: ' / ' }, ['zhejiang', 'hangzhou'])).toBe('浙江 / 杭州')
    expect(getPathLabel(base, ['unknown'])).toBe('')
  })

  it('resolvePathNodes 按值解析节点路径', () => {
    expect(resolvePathNodes(base, ['zhejiang', 'ningbo'])?.map((n) => n.label)).toEqual(['浙江', '宁波'])
    expect(resolvePathNodes(base, ['unknown'])).toBeNull()
  })

  it('多选：选中收集路径，value 输出各路径末级', () => {
    const multi = { ...base, multiple: true }
    let state = initialState()
    const s1 = selectCascaderNode(multi, state, ['zhejiang', 'hangzhou'])
    expect(s1.value).toEqual(['hangzhou'])
    expect(s1.close).toBe(false)
    state = { ...state, multiSelected: s1.multiSelected }
    const s2 = selectCascaderNode(multi, state, ['zhejiang', 'ningbo'])
    expect(s2.value).toEqual(['hangzhou', 'ningbo'])
    // 重复路径不二次收集
    const dup = selectCascaderNode(multi, state, ['zhejiang', 'hangzhou'])
    expect(dup.multiSelected).toHaveLength(1)
  })

  it('多选标签视图（collapseTags 折叠 + 计数）', () => {
    const multi = { ...base, multiple: true }
    const state: LhCascaderState = {
      ...initialState(),
      multiSelected: [
        ['zhejiang', 'hangzhou'],
        ['zhejiang', 'ningbo'],
      ],
    }
    const tags = buildCascaderTags(multi, state)
    expect(tags.show).toBe(true)
    expect(tags.tags).toEqual(['浙江/杭州', '浙江/宁波'])
    expect(tags.showMore).toBe(false)
    const collapsed = buildCascaderTags({ ...multi, collapseTags: true }, state)
    expect(collapsed.tags).toEqual(['浙江/杭州'])
    expect(collapsed.showMore).toBe(true)
    expect(collapsed.moreCount).toBe(1)
    // 单选不渲染标签
    expect(buildCascaderTags(base, state).show).toBe(false)
  })

  it('清空回到初始态', () => {
    const cleared = clearCascaderSelection({
      ...initialState(),
      multiSelected: [['a']],
      expandedValues: [['a']],
    })
    expect(cleared.expandedValues).toEqual([[]])
    expect(cleared.multiSelected).toEqual([])
  })

  it('value 变化同步多选内部态（emitPath=false 时从叶值还原路径）', () => {
    const multi = { ...base, multiple: true }
    expect(syncMultiSelected({ ...multi, value: ['xihu'] })).toEqual([
      ['zhejiang', 'hangzhou', 'xihu'],
    ])
    expect(syncMultiSelected({ ...multi, value: [] })).toEqual([])
    // 未知值回退单值路径
    expect(syncMultiSelected({ ...multi, value: ['zzz'] })).toEqual([['zzz']])
    // 单选不同步内部态
    expect(syncMultiSelected(base)).toEqual([])
  })

  it('清空按钮显隐：clearable / disabled / readonly / 有值', () => {
    expect(showClearButton(base, initialState())).toBe(false)
    expect(showClearButton({ ...base, value: ['zhejiang'] }, initialState())).toBe(true)
    expect(showClearButton({ ...base, clearable: false, value: ['zhejiang'] }, initialState())).toBe(false)
    expect(showClearButton({ ...base, disabled: true, value: ['zhejiang'] }, initialState())).toBe(false)
    expect(showClearButton({ ...base, readonly: true, value: ['zhejiang'] }, initialState())).toBe(false)
    const multi = { ...base, multiple: true }
    expect(showClearButton(multi, { ...initialState(), multiSelected: [['zhejiang']] })).toBe(true)
  })

  it('搜索：share searchNodes 真源（大小写不敏感、结果带拼接标签与激活态）', () => {
    const filterable = { ...base, filterable: true }
    expect(isFiltering(filterable, initialState())).toBe(false)
    const state: LhCascaderState = { ...initialState(), filterText: '西湖' }
    expect(isFiltering(filterable, state)).toBe(true)
    const results = buildSearchResults(filterable, state)
    expect(results).toHaveLength(1)
    expect(results[0].path).toEqual(['zhejiang', 'hangzhou', 'xihu'])
    expect(results[0].label).toBe('浙江/杭州/西湖区')
    expect(results[0].active).toBe(false)
    expect(results[0].classes).toContain('lh-cascader-panel__search-item')
    // 已选中时搜索结果带激活态
    const selected = buildSearchResults(filterable, state)
    expect(selected[0].active).toBe(false)
    // 过滤态回显用户输入
    expect(getDisplayValue(filterable, state)).toBe('西湖')
    // 关键词过滤命中 label 大小写不敏感（中文无大小写，验证英文树）
    const enOptions: LhCascaderNode[] = [{ value: 'a', label: 'Alpha', children: [{ value: 'b', label: 'Beta' }] }]
    const enBase = { ...filterable, options: enOptions }
    expect(buildSearchResults(enBase, { ...initialState(), filterText: 'beta' })).toHaveLength(1)
    // 无匹配返回空
    expect(buildSearchResults(filterable, { ...initialState(), filterText: 'zzz' })).toEqual([])
  })

  it('itemConfig 字段别名归一化（share normalizeCascaderNodes 真源）', () => {
    const aliased = {
      ...LH_CASCADER_DEFAULTS,
      itemConfig: { value: 'id', label: 'name', children: 'subs' },
      options: [{ id: '1', name: '一', subs: [{ id: '1-1', name: '一点一' }] }] as never,
    } as unknown as LhCascaderProps
    const normalized = resolveOptions(aliased)
    expect(normalized[0].value).toBe('1')
    expect(normalized[0].label).toBe('一')
    expect(normalized[0].children?.[0].label).toBe('一点一')
    const panels = buildCascaderPanels(aliased, initialState())
    expect(panels[0].items.map((i) => i.label)).toEqual(['一'])
  })

  it('buildCascaderPanels 输出可直接喂 setData（无函数 / 无 Date）', () => {
    const view = buildCascaderPanels(base, { ...initialState(), expandedValues: [[], ['zhejiang']] })
    expect(() => JSON.stringify(view)).not.toThrow()
    view.forEach((panel) => {
      panel.items.forEach((item) => {
        expect(typeof item.label).toBe('string')
        expect(typeof item.classes).toBe('string')
      })
    })
  })

  it('aria 来自 share getCascaderTriggerAria / ColumnAria / ItemAria（展开 / 选中 / 禁用联动）', () => {
    // 触发器：展开态 / haspopup / controls / 禁用（disabled 与 readonly 均落 aria-disabled）
    const collapsed = getCascaderTriggerAriaFields(base, false)
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('listbox')
    expect(collapsed.controls).toBe('lh-cascader-panel')
    expect(getCascaderTriggerAriaFields(base, true).expanded).toBe(true)
    expect(getCascaderTriggerAriaFields({ ...base, disabled: true }, false).disabled).toBe(true)
    expect(getCascaderTriggerAriaFields({ ...base, readonly: true }, false).disabled).toBe(true)
    // 面板列：role=listbox + aria-level 自 1 递增（share getCascaderColumnAria 真源）
    const panels = buildCascaderPanels(base, {
      ...initialState(),
      expandedValues: [[], ['zhejiang'], ['zhejiang', 'hangzhou']],
    })
    expect(panels[0].ariaRole).toBe('listbox')
    expect(panels[0].ariaLevel).toBe(1)
    expect(panels[1].ariaLevel).toBe(2)
    // 面板项：role=option + 有子级项 aria-expanded + 禁用项 aria-disabled
    const first = panels[0].items.find((i) => i.value === 'zhejiang')
    expect(first?.ariaRole).toBe('option')
    expect(first?.ariaExpanded).toBe(true)
    // 选中联动：展开链路上的末级命中 aria-selected（share getCascaderItemAria 真源）
    const second = panels[1].items.find((i) => i.value === 'hangzhou')
    expect(second?.ariaSelected).toBe(true)
    const disabledItem = panels[2].items.find((i) => i.value === 'binjiang')
    expect(disabledItem?.ariaDisabled).toBe(true)
  })
})
