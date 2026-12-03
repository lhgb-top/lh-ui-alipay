/**
 * lh-highlight 单测：端侧 logic 胶水 + Component 调度模拟
 *
 * 切分 / 类名 / 无障碍标签真源在 share core/highlight（core 单测唯一一份在
 * share 仓）；这里测 alipay 端的视图状态映射（segments 段视图预算、
 * markClass / markStyle 透传）与 properties / observers 调度。
 */
import { describe, expect, it } from 'vitest'
import { createLhHighlightViewState } from '../../src/components/lh-highlight/logic'
import { createLhHighlightOptions } from '../../src/components/lh-highlight/lh-highlight'
import { LH_HIGHLIGHT_DEFAULTS } from '../../src/components/lh-highlight/types'
import type { AlipayComponentOptions, AlipayComponentInstance } from '../../src/types/alipay'
import type { LhHighlightProps } from '../../src/components/lh-highlight/types'

const base: LhHighlightProps = { ...LH_HIGHLIGHT_DEFAULTS }

const longText = 'lh-ui 是一个跨端组件库家族，双血脉架构，八仓齐发，文档站十站齐备'

/** 模拟组件实例（行为对齐支付宝小程序运行时） */
interface FakeInstance extends AlipayComponentInstance {
  events: Array<{ name: string; detail?: Record<string, unknown> }>
}

function mount(
  options: AlipayComponentOptions,
  initialProps?: Record<string, unknown>,
): FakeInstance {
  const inst: FakeInstance = {
    data: { ...(options.data ?? {}) },
    properties: {},
    events: [],
    setData(d: Record<string, unknown>) {
      Object.assign(inst.data, d)
    },
    triggerEvent(name: string, detail?: Record<string, unknown>) {
      inst.events.push({ name, detail })
    },
    createSelectorQuery() {
      return null
    },
  }
  for (const [key, decl] of Object.entries(options.properties ?? {})) {
    inst.properties[key] = initialProps?.[key] ?? decl.value
  }
  for (const [name, method] of Object.entries(options.methods ?? {})) {
    Object.assign(inst, { [name]: (method as (...a: unknown[]) => unknown).bind(inst) })
  }
  options.lifetimes?.attached?.call(inst)
  return inst
}

/** properties 变化 → 触发相关 observers */
function patchProps(inst: FakeInstance, options: AlipayComponentOptions, patch: Record<string, unknown>) {
  Object.assign(inst.properties, patch)
  for (const [keyStr, handler] of Object.entries(options.observers ?? {})) {
    const keys = keyStr.split(',').map((k) => k.trim())
    if (Object.keys(patch).some((k) => keys.includes(k))) {
      ;(handler as (...a: unknown[]) => unknown).apply(inst, [])
    }
  }
}

describe('lh-highlight logic（视图状态映射）', () => {
  it('默认值与 LH_HIGHLIGHT_DEFAULTS 一致', () => {
    expect(LH_HIGHLIGHT_DEFAULTS.caseSensitive).toBe(false)
  })

  it('默认分段：无关键词时整段为普通文本', () => {
    const view = createLhHighlightViewState({ ...base, content: longText })
    expect(view.segments).toHaveLength(1)
    expect(view.segments[0].hit).toBe(false)
    expect(view.segments[0].text).toBe(longText)
    expect(view.segments[0].markClass).toBe('')
    expect(view.segments[0].markStyle).toBe('')
  })

  it('大小写归一：命中段原样输出，类名为 lh-highlight__mark', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: 'lh-ui',
    })
    expect(view.segments.map((s) => s.text).join('')).toBe('LH-UI 是跨端组件库')
    const hit = view.segments.find((s) => s.hit)
    expect(hit?.text).toBe('LH-UI')
    expect(hit?.markClass).toBe('lh-highlight__mark')
    expect(view.classes).toEqual(['lh-highlight'])
  })

  it('case-sensitive：大小写敏感时不归一匹配', () => {
    const sensitive = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: 'lh-ui',
      caseSensitive: true,
    })
    expect(sensitive.segments).toHaveLength(1)
    expect(sensitive.segments[0].hit).toBe(false)
    const matched = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: 'LH-UI',
      caseSensitive: true,
    })
    expect(matched.segments.find((s) => s.hit)?.text).toBe('LH-UI')
  })

  it('多关键词最长匹配：同位置最长者优先切分', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'x bbb y',
      keywords: ['bb', 'bbb'],
    })
    const hits = view.segments.filter((s) => s.hit)
    expect(hits).toHaveLength(1)
    expect(hits[0].text).toBe('bbb')
  })

  it('无命中：根类名追加 --plain，命中时不加', () => {
    const plain = createLhHighlightViewState({
      ...base,
      content: '没有任何关键词',
      keywords: ['zzz'],
    })
    expect(plain.classes).toContain('lh-highlight--plain')
    const hit = createLhHighlightViewState({
      ...base,
      content: '含关键词的文本',
      keywords: ['关键词'],
    })
    expect(hit.classes).toEqual(['lh-highlight'])
    expect(hit.classes).not.toContain('lh-highlight--plain')
  })

  it('highlight-class / highlight-style 透传到命中段，普通段不带', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: 'lh-ui',
      highlightClass: 'custom-mark',
      highlightStyle: 'color: #B87800;',
    })
    const hit = view.segments.find((s) => s.hit)
    const plain = view.segments.find((s) => !s.hit)
    expect(hit?.markClass).toBe('lh-highlight__mark custom-mark')
    expect(hit?.markStyle).toBe('color: #B87800;')
    expect(plain?.markClass).toBe('')
    expect(plain?.markStyle).toBe('')
  })

  it('max-length 截断：超长时先截断再切分（省略号位置稳定）', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'abcdefghij',
      keywords: 'fgh',
      maxLength: 5,
    })
    expect(view.segments.map((s) => s.text).join('')).toBe('abcde…')
    expect(view.segments.every((s) => !s.hit)).toBe(true)
  })

  it('aria 标签：自定义优先 / 内容前 40 字摘要兜底', () => {
    const custom = createLhHighlightViewState({
      ...base,
      content: longText,
      highlightLabel: '高亮文本',
    })
    expect(custom.ariaLabel).toBe('高亮文本')
    const fallback = createLhHighlightViewState({ ...base, content: longText })
    expect(fallback.ariaLabel).toBe(longText.slice(0, 40))
  })

  it('段视图 key 稳定唯一（a:key 绑定用）', () => {
    const view = createLhHighlightViewState({
      ...base,
      content: 'LH-UI 是跨端组件库',
      keywords: ['LH-UI', '组件库'],
    })
    const keys = view.segments.map((s) => s.key)
    expect(new Set(keys).size).toBe(keys.length)
    expect(keys.every((k) => k.startsWith('seg-'))).toBe(true)
  })
})

describe('lh-highlight Component 调度模拟', () => {
  it('properties 默认值与 LH_HIGHLIGHT_DEFAULTS 一致', () => {
    const props = createLhHighlightOptions().properties as Record<string, { value?: unknown }>
    expect(props.content?.value).toBe('')
    expect(props.keywords?.value).toEqual([])
    expect(props['case-sensitive']?.value).toBe(false)
    expect(props['highlight-class']?.value).toBe('')
    expect(props['highlight-style']?.value).toBe('')
    expect(props['max-length']?.value).toBe(null)
    expect(props['highlight-label']?.value).toBe('')
  })

  it('attached 产出首屏视图数据', () => {
    const inst = mount(createLhHighlightOptions(), { content: longText, keywords: 'lh-ui' })
    const data = inst.data
    expect((data.classes as string[])).toEqual(['lh-highlight'])
    const segments = data.segments as Array<{ text: string; hit: boolean }>
    expect(segments.map((s) => s.text).join('')).toBe(longText)
    expect(segments.filter((s) => s.hit).map((s) => s.text)).toEqual(['lh-ui'])
    expect(data.ariaLabel).toBe(longText.slice(0, 40))
  })

  it('observers 联动：keywords 变化重算分段', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText })
    expect((inst.data.segments as Array<{ hit: boolean }>).every((s) => !s.hit)).toBe(true)
    patchProps(inst, options, { keywords: ['双血脉'] })
    const segments = inst.data.segments as Array<{ text: string; hit: boolean }>
    expect(segments.filter((s) => s.hit).map((s) => s.text)).toEqual(['双血脉'])
    expect(inst.data.classes).toContain('lh-highlight')
    expect(inst.data.classes).not.toContain('lh-highlight--plain')
  })

  it('observers 联动：case-sensitive 变化改变命中', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: 'LH-UI 跨端', keywords: 'lh-ui' })
    expect((inst.data.segments as Array<{ hit: boolean }>).filter((s) => s.hit)).toHaveLength(1)
    patchProps(inst, options, { 'case-sensitive': true })
    expect((inst.data.segments as Array<{ hit: boolean }>).filter((s) => s.hit)).toHaveLength(0)
    expect(inst.data.classes).toContain('lh-highlight--plain')
  })

  it('observers 联动：highlight-class 透传到命中段', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: 'LH-UI 跨端', keywords: 'lh-ui' })
    patchProps(inst, options, { 'highlight-class': 'custom-mark', 'highlight-style': 'font-weight: 700;' })
    const hit = (inst.data.segments as Array<{ hit: boolean; markClass: string; markStyle: string }>).find(
      (s) => s.hit,
    )
    expect(hit?.markClass).toBe('lh-highlight__mark custom-mark')
    expect(hit?.markStyle).toBe('font-weight: 700;')
  })

  it('observers 联动：max-length 截断内容', () => {
    const options = createLhHighlightOptions()
    const inst = mount(options, { content: longText, keywords: 'lh-ui' })
    patchProps(inst, options, { 'max-length': 10 })
    const segments = inst.data.segments as Array<{ text: string }>
    expect(segments.map((s) => s.text).join('')).toBe(`${longText.slice(0, 10)}…`)
  })
})
