/**
 * lh-popconfirm 逻辑层单测（share core popconfirm 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_POPCONFIRM_DEFAULTS,
  getPopconfirmClasses,
  getPopconfirmClassesFor,
  getPopconfirmIcon,
  getPopconfirmStyleText,
  getNextPopconfirmVisible,
  resolveCancelText,
  resolveConfirmText,
  resolvePopconfirmPosition,
  getPopconfirmPopperRole,
  getPopconfirmTriggerAriaFields,
  toPopconfirmState,
} from '../../src/components/lh-popconfirm/logic'
import type { LhPopconfirmProps } from '../../src/components/lh-popconfirm/logic'
import type { LhDOMRectLike } from '@lh-ui/share/lib/core/shared/popper'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhPopconfirmProps = { ...LH_POPCONFIRM_DEFAULTS }

/** 测试用 rect（right / bottom 由 left/top 推导，与 SelectorQuery 归一逻辑一致） */
function rect(left: number, top: number, width: number, height: number): LhDOMRectLike {
  return { left, top, width, height, right: left + width, bottom: top + height }
}

describe('lh-popconfirm logic', () => {
  it('默认值与 LH_POPCONFIRM_DEFAULTS 一致（share 常量对齐）', () => {
    expect(LH_POPCONFIRM_DEFAULTS.visible).toBe(false)
    expect(LH_POPCONFIRM_DEFAULTS.type).toBe('warning')
    expect(LH_POPCONFIRM_DEFAULTS.placement).toBe('top')
    expect(LH_POPCONFIRM_DEFAULTS.trigger).toBe('click')
    expect(LH_POPCONFIRM_DEFAULTS.showIcon).toBe(true)
    expect(LH_POPCONFIRM_DEFAULTS.confirmButtonType).toBe('primary')
  })

  it('浮层类名挂语气与方位修饰（share getPopconfirmClass 真源）', () => {
    expect(getPopconfirmClasses({ ...base })[0]).toBe('lh-popconfirm__popper')
    expect(getPopconfirmClasses({ ...base })).toContain('lh-popconfirm__popper--warning')
    expect(getPopconfirmClasses({ ...base, type: 'info' })).toContain('lh-popconfirm__popper--info')
    expect(getPopconfirmClasses({ ...base, type: 'danger' })).toContain('lh-popconfirm__popper--danger')
    expect(getPopconfirmClasses({ ...base, placement: 'bottom' })).toContain('lh-popconfirm__popper--bottom')
    expect(getPopconfirmClasses({ ...base, placement: 'right-start' })).toContain(
      'lh-popconfirm__popper--right-start',
    )
    expect(getPopconfirmClasses({ ...base, popperClass: 'my-pop' })).toContain('my-pop')
    expect(getPopconfirmClasses({ ...base })).not.toContain('my-pop')
  })

  it('语气图标名映射（share getPopconfirmIconName 真源）', () => {
    expect(getPopconfirmIcon({ ...base, type: 'info' })).toBe('info')
    expect(getPopconfirmIcon({ ...base, type: 'warning' })).toBe('warning')
    expect(getPopconfirmIcon({ ...base, type: 'danger' })).toBe('error')
  })

  it('按钮文案：props 优先，未传走语言包兜底（不持有文案副本）', () => {
    expect(resolveConfirmText({ ...base })).toBe('确定')
    expect(resolveCancelText({ ...base })).toBe('取消')
    expect(resolveConfirmText({ ...base, confirmText: '好的' })).toBe('好的')
    expect(resolveCancelText({ ...base, cancelText: '算了' })).toBe('算了')
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      expect(getPopconfirmStyleText({ ...base })).toBe('z-index: 2088;')
      expect(getPopconfirmStyleText({ ...base, zIndex: 100 })).toBe('z-index: 100;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('toPopconfirmState 保留 share 全部契约字段', () => {
    const state = toPopconfirmState({ ...base, visible: true })
    expect(state.type).toBe('warning')
    expect(state.placement).toBe('top')
    expect(state.trigger).toBe('click')
    expect(state.visible).toBe(true)
    expect(state.disabled).toBe(false)
    expect(state.showIcon).toBe(true)
  })

  it('受控切换：disabled 时不响应', () => {
    expect(getNextPopconfirmVisible({ ...base, visible: false })).toBe(true)
    expect(getNextPopconfirmVisible({ ...base, visible: true })).toBe(false)
    expect(getNextPopconfirmVisible({ ...base, disabled: true })).toBeUndefined()
  })

  it('buildViewState 输出可直接喂 setData（字符串 / 字符串数组，无函数 / 无 Date）', () => {
    const classes = getPopconfirmClasses({ ...base })
    expect(classes.every((c) => typeof c === 'string')).toBe(true)
    expect(typeof getPopconfirmStyleText({ ...base })).toBe('string')
    expect(typeof getPopconfirmIcon({ ...base })).toBe('string')
    expect(typeof resolveConfirmText({ ...base })).toBe('string')
  })

  it('resolvePopconfirmPosition：触发器 rect + 视口 → position:fixed + left/top（share popper 纯数学）', () => {
    // 视口 375x600；气泡 200x64；placement top：300 - 64 - 8 = 228；交叉轴居中 100 + (120-200)/2 = 60
    const result = resolvePopconfirmPosition(
      { ...base },
      { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('position: fixed;')
    expect(result?.style).toContain('left: 60px;')
    expect(result?.style).toContain('top: 228px;')
    expect(result?.style).toContain('--lh-arrow-offset: 100px;')
  })

  it('resolvePopconfirmPosition：主轴越界 flip（bottom 放不下翻 top），class 方位随之覆盖', () => {
    // 触发器贴视口底部：bottom 放不下（540+40+8+64=652 > 592），top 放得下（540-8-64=468 ≥ 8）
    const result = resolvePopconfirmPosition(
      { ...base, placement: 'bottom' },
      { triggerRect: rect(100, 540, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('top: 468px;')
    // flip 后的实际方位驱动预设类名覆盖（语气修饰保留，箭头朝向切换）
    const classes = getPopconfirmClassesFor({ ...base, placement: 'bottom' }, 'top')
    expect(classes).toContain('lh-popconfirm__popper--top')
    expect(classes).toContain('lh-popconfirm__popper--warning')
    expect(classes).not.toContain('lh-popconfirm__popper--bottom')
  })

  it('resolvePopconfirmPosition：气泡 rect 缺省按 0 尺寸估计，主轴贴边距离仍正确', () => {
    // 首次测量气泡未渲染：top 主轴贴边 = 300 - 0 - 8 = 292
    const result = resolvePopconfirmPosition(
      { ...base },
      { triggerRect: rect(100, 300, 120, 40), viewport: { width: 375, height: 600 } },
    )
    expect(result?.placement).toBe('top')
    expect(result?.style).toContain('top: 292px;')
  })

  it('resolvePopconfirmPosition：无效测量返回 undefined（ts 层回退 CSS 预设定位）', () => {
    // 触发器零尺寸 / 非有限字段 / 视口缺失 → undefined
    expect(
      resolvePopconfirmPosition(
        { ...base },
        { triggerRect: rect(100, 300, 0, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
      ),
    ).toBeUndefined()
    expect(
      resolvePopconfirmPosition(
        { ...base },
        {
          triggerRect: rect(Number.NaN, 300, 120, 40),
          popperRect: rect(0, 0, 200, 64),
          viewport: { width: 375, height: 600 },
        },
      ),
    ).toBeUndefined()
    expect(
      resolvePopconfirmPosition(
        { ...base },
        { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 0, height: 0 } },
      ),
    ).toBeUndefined()
  })

  it('resolvePopconfirmPosition：输出继承 z-index 兜底（props > getLhConfig().zIndex）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 2088 })
    try {
      const result = resolvePopconfirmPosition(
        { ...base },
        { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
      )
      expect(result?.style).toContain('z-index: 2088;')
    } finally {
      setLhConfig({ zIndex: origin })
    }
    const explicit = resolvePopconfirmPosition(
      { ...base, zIndex: 100 },
      { triggerRect: rect(100, 300, 120, 40), popperRect: rect(0, 0, 200, 64), viewport: { width: 375, height: 600 } },
    )
    expect(explicit?.style).toContain('z-index: 100;')
  })

  it('aria 来自 share getPopconfirmTriggerAria / PopperAria（展开 / 禁用联动）', () => {
    // 触发器：展开态 / haspopup / controls / 禁用
    const collapsed = getPopconfirmTriggerAriaFields({ ...base, visible: false })
    expect(collapsed.expanded).toBe(false)
    expect(collapsed.haspopup).toBe('true')
    expect(collapsed.controls).toBe('lh-popconfirm-popper')
    expect(getPopconfirmTriggerAriaFields({ ...base, visible: true }).expanded).toBe(true)
    expect(getPopconfirmTriggerAriaFields({ ...base, disabled: true }).disabled).toBe(true)
    // 气泡：role=alertdialog（share getPopconfirmPopperAria 真源）
    expect(getPopconfirmPopperRole()).toBe('alertdialog')
  })
})
