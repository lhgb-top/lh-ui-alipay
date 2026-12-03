/**
 * lh-dropdown 逻辑层单测（share core dropdown 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_DROPDOWN_DEFAULTS,
  buildDropdownItems,
  getDropdownItemClasses,
  getDropdownMenuClasses,
  getDropdownMenuClassesFor,
  getDropdownMenuRole,
  getDropdownMenuStyleText,
  getDropdownTriggerAriaFields,
  getNextVisible,
  resolveDropdownPosition,
} from '../../src/components/lh-dropdown/logic'
import type { LhDropdownItem, LhDropdownProps } from '../../src/components/lh-dropdown/logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhDropdownProps = { ...LH_DROPDOWN_DEFAULTS }

/** 测试用 rect（right / bottom 由 left/top 推导，与 SelectorQuery 归一逻辑一致） */
function rect(left: number, top: number, width: number, height: number): LhDOMRectLike {
  return { left, top, width, height, right: left + width, bottom: top + height }
}

describe('lh-dropdown logic', () => {
  it('默认值与 LH_DROPDOWN_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_DROPDOWN_DEFAULTS.visible).toBe(false)
    expect(LH_DROPDOWN_DEFAULTS.placement).toBe('bottom-start')
    expect(LH_DROPDOWN_DEFAULTS.trigger).toBe('click')
    expect(LH_DROPDOWN_DEFAULTS.disabled).toBe(false)
    expect(LH_DROPDOWN_DEFAULTS.hideOnClick).toBe(true)
    expect(LH_DROPDOWN_DEFAULTS.items).toEqual([])
  })

  it('菜单类名挂方位修饰与 popperClass（share getDropdownClass 真源）', () => {
    expect(getDropdownMenuClasses({ ...base, placement: 'bottom-start' })).toContain(
      'lh-dropdown__menu--bottom-start',
    )
    expect(getDropdownMenuClasses({ ...base, placement: 'top-end' })).toContain('lh-dropdown__menu--top-end')
    expect(getDropdownMenuClasses({ ...base, popperClass: 'my-menu' })).toContain('my-menu')
    expect(getDropdownMenuClasses({ ...base, popperClass: 'my-menu' })[0]).toBe('lh-dropdown__menu')
    expect(getDropdownMenuClasses({ ...base })).not.toContain('my-menu')
  })

  it('菜单项类名挂 disabled / divided（share getDropdownItemClass 真源）', () => {
    expect(getDropdownItemClasses({ label: 'a' })).toEqual(['lh-dropdown__item'])
    expect(getDropdownItemClasses({ label: 'a', disabled: true })).toContain('lh-dropdown__item--disabled')
    expect(getDropdownItemClasses({ label: 'a', divided: true })).toContain('lh-dropdown__item--divided')
  })

  it('maxHeight 映射 overflow:auto（share getDropdownMenuStyle 真源）', () => {
    expect(getDropdownMenuStyleText({ ...base, maxHeight: 200 })).toContain('max-height: 200px;')
    expect(getDropdownMenuStyleText({ ...base, maxHeight: 200 })).toContain('overflow: auto;')
    expect(getDropdownMenuStyleText({ ...base, maxHeight: '40vh' })).toContain('max-height: 40vh;')
    expect(getDropdownMenuStyleText({ ...base })).not.toContain('max-height:')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getDropdownMenuStyleText({ ...base })).toContain('z-index: 2088;')
      expect(getDropdownMenuStyleText({ ...base, zIndex: 100 })).toContain('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('预计算菜单项可直接喂 setData：command 缺省回退下标', () => {
    const items: LhDropdownItem[] = [
      { label: '新增' },
      { label: '编辑', command: 'edit' },
      { label: '删除', command: 'del', disabled: true, divided: true },
    ]
    const view = buildDropdownItems({ ...base, items })
    expect(view).toHaveLength(3)
    expect(view[0]).toEqual({
      key: '0',
      label: '新增',
      command: 0,
      classes: 'lh-dropdown__item',
      ariaRole: 'menuitem',
      ariaDisabled: false,
    })
    expect(view[1].command).toBe('edit')
    expect(view[1].key).toBe('edit')
    expect(view[2].classes).toContain('lh-dropdown__item--disabled')
    expect(view[2].classes).toContain('lh-dropdown__item--divided')
    // 纯数据形态：无函数 / 无 Date
    view.forEach((item) => {
      expect(typeof item.label).toBe('string')
      expect(typeof item.classes).toBe('string')
      expect(['string', 'number']).toContain(typeof item.command)
    })
  })

  it('aria 来自 share getDropdownTriggerAria / getMenuAria / getItemAria（展开 / 禁用联动）', () => {
    // 触发器：展开态与禁用态
    const collapsed = getDropdownTriggerAriaFields({ ...base, visible: false })
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('menu')
    expect(collapsed.controls).toBe('lh-dropdown-popper')
    expect(collapsed.disabled).toBe(false)
    const expanded = getDropdownTriggerAriaFields({ ...base, visible: true })
    expect(expanded.expanded).toBe(true)
    const disabled = getDropdownTriggerAriaFields({ ...base, disabled: true })
    expect(disabled.disabled).toBe(true)
    // 菜单容器：role=menu（share getDropdownMenuAria 真源）
    expect(getDropdownMenuRole()).toBe('menu')
    // 菜单项：role=menuitem + aria-disabled（share getDropdownItemAria 真源）
    const items: LhDropdownItem[] = [{ label: '可用' }, { label: '禁用', disabled: true }]
    const view = buildDropdownItems({ ...base, items })
    expect(view[0].ariaRole).toBe('menuitem')
    expect(view[0].ariaDisabled).toBe(false)
    expect(view[1].ariaRole).toBe('menuitem')
    expect(view[1].ariaDisabled).toBe(true)
  })

  it('受控切换：disabled 时不响应（getNextVisible 返回 undefined）', () => {
    expect(getNextVisible({ ...base, visible: false })).toBe(true)
    expect(getNextVisible({ ...base, visible: true })).toBe(false)
    expect(getNextVisible({ ...base, disabled: true })).toBeUndefined()
  })

  it('resolveDropdownPosition：触发器 rect + 视口 → position:fixed + left/top（share popper 纯数学）', () => {
    // 视口 375x600；菜单 160x96；bottom-start：140 + 8 = 148 贴触发器下方，start 对齐 left = 40
    const result = resolveDropdownPosition(
      { ...base },
      { triggerRect: rect(40, 100, 120, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('bottom-start')
    expect(result?.style).toContain('position: fixed;')
    expect(result?.style).toContain('left: 40px;')
    expect(result?.style).toContain('top: 148px;')
    // 菜单面板无箭头（share styles 无箭头 BEM），不输出箭头偏移变量
    expect(result?.style).not.toContain('--lh-arrow-offset')
  })

  it('resolveDropdownPosition：主轴越界 flip（bottom-start 放不下翻 top-start），class 方位随之覆盖', () => {
    // 触发器贴视口底部：bottom 放不下（540+40+8+96=684 > 592），top 放得下（500-8-96=396 ≥ 8）
    const result = resolveDropdownPosition(
      { ...base },
      { triggerRect: rect(40, 500, 120, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top-start')
    expect(result?.style).toContain('top: 396px;')
    expect(result?.style).toContain('left: 40px;')
    // flip 后的实际方位驱动预设类名覆盖
    const classes = getDropdownMenuClassesFor({ ...base, placement: 'top-end' }, 'bottom-start')
    expect(classes).toContain('lh-dropdown__menu--bottom-start')
    expect(classes).not.toContain('lh-dropdown__menu--top-end')
  })

  it('resolveDropdownPosition：菜单 rect 缺省按 0 尺寸估计，贴边距离与 start 对齐仍正确', () => {
    // 首次测量菜单未渲染：bottom 主轴贴边 = 100 + 40 + 8 = 148；start 对齐不受 0 尺寸影响
    const result = resolveDropdownPosition(
      { ...base },
      { triggerRect: rect(40, 100, 120, 40), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('bottom-start')
    expect(result?.style).toContain('top: 148px;')
    expect(result?.style).toContain('left: 40px;')
  })

  it('resolveDropdownPosition：无效测量返回 undefined（ts 层回退 CSS 预设定位）', () => {
    // 触发器零尺寸 / 非有限字段 / 视口缺失 → undefined
    expect(
      resolveDropdownPosition(
        { ...base },
        { triggerRect: rect(40, 100, 0, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 375, height: 600 } },
      ),
    ).toBeUndefined()
    expect(
      resolveDropdownPosition(
        { ...base },
        {
          triggerRect: rect(Number.NaN, 100, 120, 40),
          popperRect: rect(0, 0, 160, 96),
          viewport: { width: 375, height: 600 },
        },
      ),
    ).toBeUndefined()
    expect(
      resolveDropdownPosition(
        { ...base },
        { triggerRect: rect(40, 100, 120, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 0, height: 0 } },
      ),
    ).toBeUndefined()
  })

  it('resolveDropdownPosition：输出继承 maxHeight 滚动样式与 z-index 兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      const result = resolveDropdownPosition(
        { ...base, maxHeight: 200 },
        { triggerRect: rect(40, 100, 120, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 375, height: 600 } },
      )
      expect(result?.style).toContain('max-height: 200px;')
      expect(result?.style).toContain('overflow: auto;')
      expect(result?.style).toContain('z-index: 2088;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
    const explicit = resolveDropdownPosition(
      { ...base, zIndex: 100 },
      { triggerRect: rect(40, 100, 120, 40), popperRect: rect(0, 0, 160, 96), viewport: { width: 375, height: 600 } },
    )
    expect(explicit?.style).toContain('z-index: 100;')
  })
})
