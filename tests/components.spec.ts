/**
 * lh-input / lh-tag / lh-switch / lh-dialog / lh-checkbox / lh-radio /
 * lh-icon / lh-config-provider 逻辑层单测
 *
 * 只测各组件 logic.ts 纯函数（share core 契约的端侧包装）。
 */
import { describe, expect, it } from 'vitest'
import {
  getLabelClasses,
  getWrapperClasses,
  getWordCountText,
  shouldShowLimit,
} from '../src/components/lh-input/logic'
import { getTagClasses } from '../src/components/lh-tag/logic'
import { getSwitchClasses, getSwitchLabelText } from '../src/components/lh-switch/logic'
import { canDialogClose, getDialogClasses, getDialogContentStyle } from '../src/components/lh-dialog/logic'
import { isValueChecked, toggleValues } from '../src/components/lh-checkbox/logic'
import { getRadioClasses, isRadioSelected } from '../src/components/lh-radio/logic'
import { getIconClasses, getIconStyle } from '../src/components/lh-icon/logic'
import {
  getLhConfigProviderClasses,
  LH_CONFIG_PROVIDER_DEFAULTS,
} from '../src/components/lh-config-provider/logic'
import { getDividerClasses } from '../src/components/lh-divider/logic'
import { getSpaceClasses, getSpaceStyleText } from '../src/components/lh-space/logic'
import { getRowClasses } from '../src/components/lh-row/logic'
import { getColClasses, getColStyleText } from '../src/components/lh-col/logic'
import { getLayoutClasses } from '../src/components/lh-layout/logic'
import { getAvatarClasses, getAvatarDisplayText, hasAvatarImage } from '../src/components/lh-avatar/logic'
import { getBadgeClasses, getBadgeDisplayValue, isBadgeHidden } from '../src/components/lh-badge/logic'
import { getCardClasses } from '../src/components/lh-card/logic'
import { getEmptyClasses } from '../src/components/lh-empty/logic'
import { getImageClasses, getImageMode, getPreviewUrls } from '../src/components/lh-image/logic'
import { styleToString } from '../src/utils/props'
import { getLhConfig } from '../src/config-provider/config'

describe('lh-input logic', () => {
  it('float label 浮起：聚焦或有值（share isInputLabelFloating 真源）', () => {
    expect(
      getLabelClasses({ value: '', focused: true, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: 'abc', focused: false, labelPosition: 'float' }),
    ).toContain('lh-input__label--float')
    expect(
      getLabelClasses({ value: '', focused: false, labelPosition: 'float' }),
    ).not.toContain('lh-input__label--float')
  })

  it('静态位置不浮动', () => {
    expect(
      getLabelClasses({ value: 'abc', focused: true, labelPosition: 'top' }),
    ).not.toContain('lh-input__label--float')
  })

  it('wrapper 修饰：has-label / has-value / label 位置', () => {
    const classes = getWrapperClasses({ value: 'x', label: '名' } as never)
    expect(classes).toContain('lh-input')
    expect(classes).toContain('lh-input__wrapper--has-label')
    expect(classes).toContain('lh-input__wrapper--has-value')
  })

  it('字数统计与展示开关', () => {
    expect(getWordCountText({ value: 'abc', maxlength: 20 } as never)).toBe('3/20')
    expect(shouldShowLimit({ showWordLimit: false, maxlength: 20 } as never)).toBe(true)
    expect(shouldShowLimit({ showWordLimit: false, maxlength: undefined } as never)).toBe(false)
  })
})

describe('lh-tag logic', () => {
  it('type / 尺寸 / 修饰', () => {
    const classes = getTagClasses({
      type: 'success',
      size: 'small',
      closable: true,
      disabled: false,
      round: false,
      hit: false,
    })
    expect(classes.some((c) => c.startsWith('lh-tag'))).toBe(true)
  })
})

describe('lh-switch logic', () => {
  it('未选时取 inactiveText（getSwitchLabel 真源）', () => {
    expect(
      getSwitchLabelText({
        checked: false,
        disabled: false,
        loading: false,
        size: undefined,
        activeText: '开',
        inactiveText: '关',
      }),
    ).toBe('关')
  })

  it('选中后取 activeText', () => {
    expect(
      getSwitchLabelText({
        checked: true,
        disabled: false,
        loading: false,
        size: undefined,
        activeText: '开',
        inactiveText: '关',
      }),
    ).toBe('开')
  })

  it('类名含 lh-switch', () => {
    const classes = getSwitchClasses({
      checked: true,
      disabled: false,
      loading: false,
      size: undefined,
      activeText: '',
      inactiveText: '',
    })
    expect(classes.some((c) => c.startsWith('lh-switch'))).toBe(true)
  })
})

describe('lh-dialog logic', () => {
  it('canClose 走 share 契约（modalClick 由 closeOnClickModal 控制）', () => {
    const base = {
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center' as const,
      zIndex: undefined,
    }
    expect(canDialogClose(base, 'modalClick')).toBe(true)
    expect(canDialogClose({ ...base, closeOnClickModal: false }, 'modalClick')).toBe(false)
    // 小程序无 ESC 键，escape 原因恒按声明值返回（端上忽略）
    expect(canDialogClose(base, 'escape')).toBe(true)
  })

  it('类名含 lh-dialog', () => {
    const classes = getDialogClasses({
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center',
      zIndex: undefined,
    })
    expect(classes.some((c) => c.startsWith('lh-dialog'))).toBe(true)
  })

  it('z-index 未设置时走全局配置兜底（props > getLhConfig().zIndex）', () => {
    const base = {
      visible: true,
      title: '',
      width: undefined,
      top: undefined,
      lockScroll: true,
      closeOnClickModal: true,
      closeOnPressEscape: true,
      position: 'center' as const,
    }
    const fallback = getLhConfig().zIndex
    expect(getDialogContentStyle({ ...base, zIndex: undefined })).toContain(
      `z-index: ${fallback};`,
    )
    expect(getDialogContentStyle({ ...base, zIndex: 100 })).toContain('z-index: 100;')
  })
})

describe('lh-checkbox / lh-radio logic', () => {
  it('选中集合判定与切换（share 真源）', () => {
    expect(isValueChecked(['a', 'b'], 'a')).toBe(true)
    expect(isValueChecked(['a', 'b'], 'c')).toBe(false)
    expect(toggleValues(['a'], 'b', true)).toEqual(['a', 'b'])
    expect(toggleValues(['a', 'b'], 'a', false)).toEqual(['b'])
  })

  it('radio 选中走 Object.is（modelValue 等于 value）', () => {
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'b', type: 'primary' }),
    ).toBe(true)
    expect(
      isRadioSelected({ value: 'b', label: '', disabled: false, modelValue: 'a', type: 'primary' }),
    ).toBe(false)
    const classes = getRadioClasses({
      value: 'b',
      label: '',
      disabled: false,
      modelValue: 'b',
      type: 'primary',
    })
    expect(classes).toContain('lh-radio--checked')
  })
})

describe('lh-icon logic', () => {
  it('尺寸数值补 px、颜色走 style', () => {
    expect(getIconStyle({ name: 'check', size: 24, color: undefined }).fontSize).toBe('24px')
    expect(getIconStyle({ name: 'check', size: undefined, color: '#f00' }).color).toBe('#f00')
  })

  it('图标 class 走 iconfont 语义类', () => {
    expect(getIconClasses({ name: 'check', size: undefined, color: undefined })).toEqual([
      'lh-iconfont--check',
    ])
  })
})

describe('lh-config-provider logic', () => {
  it('dark 模式挂 .dark 类（暗色令牌沿 ACSS 级联）', () => {
    expect(getLhConfigProviderClasses('dark')).toEqual(['lh-config-provider', 'dark'])
  })

  it('light 模式只有基类', () => {
    expect(getLhConfigProviderClasses('light')).toEqual(['lh-config-provider'])
  })

  it('默认 mode 为 light', () => {
    expect(LH_CONFIG_PROVIDER_DEFAULTS.mode).toBe('light')
  })
})

describe('lh-divider logic', () => {
  it('text 驱动 hasContent（--with-text 与 label-position 修饰）', () => {
    const classes = getDividerClasses({
      direction: 'horizontal',
      dashed: false,
      labelPosition: 'center',
      borderStyle: '',
      text: '章节',
    })
    expect(classes).toContain('lh-divider--with-text')
    expect(classes).toContain('lh-divider--label-center')
  })

  it('无文案时不产出 with-text', () => {
    const classes = getDividerClasses({
      direction: 'horizontal',
      dashed: false,
      labelPosition: 'center',
      borderStyle: '',
      text: '',
    })
    expect(classes).not.toContain('lh-divider--with-text')
  })

  it('dashed / border-style 优先级（显式 border-style 覆盖 dashed）', () => {
    expect(
      getDividerClasses({
        direction: 'horizontal',
        dashed: true,
        labelPosition: 'center',
        borderStyle: '',
        text: '',
      }),
    ).toContain('lh-divider--dashed')
    expect(
      getDividerClasses({
        direction: 'horizontal',
        dashed: true,
        labelPosition: 'center',
        borderStyle: 'dotted',
        text: '',
      }),
    ).toContain('lh-divider--dotted')
  })

  it('垂直方向不产出 label 位置修饰', () => {
    const classes = getDividerClasses({
      direction: 'vertical',
      dashed: false,
      labelPosition: 'left',
      borderStyle: '',
      text: 'x',
    })
    expect(classes).toContain('lh-divider--vertical')
    expect(classes).not.toContain('lh-divider--label-left')
  })
})

describe('lh-space logic', () => {
  it('预设档位产出修饰类', () => {
    const classes = getSpaceClasses({ direction: 'horizontal', size: 'small', wrap: true, alignment: 'start' })
    expect(classes).toContain('lh-space--horizontal')
    expect(classes).toContain('lh-space--wrap')
    expect(classes).toContain('lh-space--small')
  })

  it('数字间距不产出档位类，内联 gap 用 px', () => {
    const classes = getSpaceClasses({ direction: 'vertical', size: 12, wrap: false, alignment: 'start' })
    expect(classes).toContain('lh-space--vertical')
    expect(classes).not.toContain('lh-space--small')
    const style = getSpaceStyleText({ direction: 'vertical', size: 12, wrap: false, alignment: 'start' })
    expect(style).toContain('column-gap: 12px;')
    expect(style).toContain('row-gap: 12px;')
  })

  it('数组间距两轴分开', () => {
    const style = getSpaceStyleText({
      direction: 'horizontal',
      size: [8, 16],
      wrap: true,
      alignment: 'center',
    })
    expect(style).toContain('column-gap: 8px;')
    expect(style).toContain('row-gap: 16px;')
    expect(style).toContain('align-items: center;')
  })

  it('预设档位内联 gap 输出 spacing token', () => {
    const style = getSpaceStyleText({ direction: 'horizontal', size: 'large', wrap: false, alignment: 'start' })
    expect(style).toContain('var(--lh-spacing-xl, 24px)')
  })
})

describe('styleToString 序列化', () => {
  it('camelCase 键序列化为 kebab-case CSS 属性', () => {
    expect(styleToString({ gridColumn: '5 / span 8', zIndex: '10' })).toBe(
      'grid-column: 5 / span 8; z-index: 10;',
    )
  })
})

describe('lh-row / lh-col logic', () => {
  it('row justify / align 映射独立类名', () => {
    expect(getRowClasses({ justify: 'center', align: 'top', wrap: true })).toEqual([
      'lh-row',
      'lh-row--center',
    ])
    expect(getRowClasses({ justify: 'start', align: 'middle', wrap: false })).toEqual([
      'lh-row',
      'lh-row--middle',
      'lh-row--nowrap',
    ])
    // align="center" 是 middle 的兼容别名
    expect(getRowClasses({ justify: 'start', align: 'center', wrap: true })).toContain('lh-row--middle')
  })

  it('col 类名与 grid-column 定位（span + offset）', () => {
    const classes = getColClasses({ span: 8, offset: 4, push: 0, pull: 0 })
    expect(classes).toContain('lh-col--8')
    expect(classes).toContain('lh-col--offset-4')
    expect(getColStyleText({ span: 8, offset: 4, push: 0, pull: 0 })).toContain('grid-column: 5 / span 8;')
    // 纯 span 走 auto-placement
    expect(getColStyleText({ span: 12, offset: 0, push: 0, pull: 0 })).toContain('grid-column: span 12;')
  })
})

describe('lh-layout logic', () => {
  it('方向类二选一', () => {
    expect(getLayoutClasses({ direction: 'horizontal' })).toEqual(['lh-layout', 'lh-layout--horizontal'])
    expect(getLayoutClasses({ direction: 'vertical' })).toEqual(['lh-layout', 'lh-layout--vertical'])
  })
})

describe('lh-avatar logic', () => {
  it('文字头像取首字（码点安全）', () => {
    expect(getAvatarDisplayText({ text: '水墨' } as never)).toBe('水')
    expect(getAvatarDisplayText({ text: 'Alice' } as never)).toBe('A')
  })

  it('空 src 不可用、http/相对路径可用', () => {
    expect(hasAvatarImage({ src: '' } as never)).toBe(false)
    expect(hasAvatarImage({ src: 'https://a.b/c.png' } as never)).toBe(true)
    expect(hasAvatarImage({ src: './local.png' } as never)).toBe(true)
  })

  it('class 挂尺寸与形状修饰', () => {
    const classes = getAvatarClasses({ size: 'large', shape: 'square' } as never)
    expect(classes).toContain('lh-avatar--large')
    expect(classes).toContain('lh-avatar--square')
  })
})

describe('lh-badge logic', () => {
  it('数字超 max 封顶为 max+', () => {
    expect(getBadgeDisplayValue({ value: 120, max: 99, content: '' } as never)).toBe('99+')
    expect(getBadgeDisplayValue({ value: 5, max: 99, content: '' } as never)).toBe('5')
  })

  it('content 优先于 value', () => {
    expect(getBadgeDisplayValue({ value: 5, max: 99, content: '新' } as never)).toBe('新')
  })

  it('数值 0 默认隐藏，showZero 放行', () => {
    expect(isBadgeHidden({ value: 0, hidden: false, showZero: false, isDot: false } as never)).toBe(true)
    expect(isBadgeHidden({ value: 0, hidden: false, showZero: true, isDot: false } as never)).toBe(false)
    expect(isBadgeHidden({ value: 3, hidden: false, showZero: false, isDot: false } as never)).toBe(false)
  })

  it('class 挂 type 与 dot 修饰', () => {
    const classes = getBadgeClasses({
      type: 'warning',
      value: '',
      size: '',
      max: 99,
      isDot: true,
      hidden: false,
      showZero: false,
      content: '',
    })
    expect(classes).toContain('lh-badge--warning')
    expect(classes).toContain('lh-badge--dot')
  })
})

describe('lh-card logic', () => {
  it('hover 档在小程序渲染为 always（无 hover 语义）', () => {
    expect(getCardClasses({ title: '', shadow: 'hover', clickable: false, loading: false })).toContain(
      'lh-card--shadow-always',
    )
    expect(getCardClasses({ title: '', shadow: 'never', clickable: false, loading: false })).toContain(
      'lh-card--shadow-never',
    )
  })

  it('clickable / loading 修饰类', () => {
    const classes = getCardClasses({ title: '', shadow: 'always', clickable: true, loading: true })
    expect(classes).toContain('lh-card--clickable')
    expect(classes).toContain('lh-card--loading')
  })
})

describe('lh-empty logic', () => {
  it('自定义 image 挂 --custom-image', () => {
    expect(getEmptyClasses({ description: '', image: 'https://a.b/x.png' })).toContain(
      'lh-empty--custom-image',
    )
    expect(getEmptyClasses({ description: '', image: '' })).toEqual(['lh-empty'])
  })
})

describe('lh-image logic', () => {
  it('fit → mode 映射（scale-down 偏离取 aspectFit）', () => {
    expect(getImageMode({ fit: 'contain' } as never)).toBe('aspectFit')
    expect(getImageMode({ fit: 'cover' } as never)).toBe('aspectFill')
    expect(getImageMode({ fit: 'scale-down' } as never)).toBe('aspectFit')
  })

  it('preview 列表未传退化为 [src]', () => {
    expect(
      getPreviewUrls({ src: 'a.png', previewSrcList: [] } as never),
    ).toEqual(['a.png'])
    expect(
      getPreviewUrls({ src: 'a.png', previewSrcList: ['b.png', 'c.png'] } as never),
    ).toEqual(['b.png', 'c.png'])
  })

  it('preview 可点击挂 --previewable', () => {
    expect(getImageClasses({ fit: 'cover', preview: true } as never)).toContain('lh-image--previewable')
  })
})
