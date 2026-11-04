/**
 * registry + 契约反向扫描测试
 *
 * 【家族对齐】机制对齐 uniapp / wxapp 仓的 registry.spec：src/index.ts 的清单与
 * src/components 真实目录、各组件 createLh<Name>Options 工厂导出三者必须一致，
 * 且 properties 默认值与 logic 层 LH_*_DEFAULTS 常量一致（防跨端漂移，
 * 对齐总纲 R-n2 精神）。
 *
 * 所有的磁盘读取都走 resolveInRoot：清单为仓内字面量，防御性确认解析结果不越出仓根。
 */
import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  LH_ALIPAY_COMPONENTS,
  LH_ALIPAY_HOSTS,
  createLhAsideOptions,
  createLhAvatarOptions,
  createLhBadgeOptions,
  createLhButtonOptions,
  createLhCardOptions,
  createLhCheckboxOptions,
  createLhColOptions,
  createLhConfigProviderOptions,
  createLhDialogOptions,
  createLhDividerOptions,
  createLhEmptyOptions,
  createLhFooterOptions,
  createLhHeaderOptions,
  createLhIconOptions,
  createLhImageOptions,
  createLhInputOptions,
  createLhLayoutOptions,
  createLhLoadingHostOptions,
  createLhMainOptions,
  createLhMessageHostOptions,
  createLhRadioOptions,
  createLhRowOptions,
  createLhSpaceOptions,
  createLhSwitchOptions,
  createLhTagOptions,
} from '../src/index'

// 不用 import.meta.url：vitest 跑在仓根，process.cwd() 即仓库根
const root = process.cwd()

/** 把相对路径解析进仓根并做边界校验（防路径穿越） */
function resolveInRoot(rel: string): string {
  const file = path.resolve(root, rel)
  if (!file.startsWith(root + path.sep)) throw new Error(`路径越界：${rel}`)
  return file
}

/** 挂载点组件在 src/{message,loading}，其余组件在 src/components/<name> */
const componentRoot = (name: string) =>
  name === 'lh-message-host'
    ? 'src/message'
    : name === 'lh-loading-host'
      ? 'src/loading'
      : `src/components/${name}`

const FACTORIES: Record<string, () => { properties?: Record<string, unknown> }> = {
  'lh-button': createLhButtonOptions,
  'lh-icon': createLhIconOptions,
  'lh-input': createLhInputOptions,
  'lh-tag': createLhTagOptions,
  'lh-checkbox': createLhCheckboxOptions,
  'lh-radio': createLhRadioOptions,
  'lh-switch': createLhSwitchOptions,
  'lh-dialog': createLhDialogOptions,
  'lh-config-provider': createLhConfigProviderOptions,
  'lh-divider': createLhDividerOptions,
  'lh-space': createLhSpaceOptions,
  'lh-row': createLhRowOptions,
  'lh-col': createLhColOptions,
  'lh-layout': createLhLayoutOptions,
  'lh-header': createLhHeaderOptions,
  'lh-aside': createLhAsideOptions,
  'lh-main': createLhMainOptions,
  'lh-footer': createLhFooterOptions,
  'lh-avatar': createLhAvatarOptions,
  'lh-badge': createLhBadgeOptions,
  'lh-card': createLhCardOptions,
  'lh-empty': createLhEmptyOptions,
  'lh-image': createLhImageOptions,
  'lh-message-host': createLhMessageHostOptions,
  'lh-loading-host': createLhLoadingHostOptions,
}

describe('registry 反向扫描', () => {
  it('src/components 目录与 LH_ALIPAY_COMPONENTS 一致', () => {
    const dir = resolveInRoot('src/components')
    const onDisk = fs
      .readdirSync(dir)
      .filter((name) => fs.statSync(path.join(dir, name)).isDirectory() && name.startsWith('lh-'))
      .sort()
    expect(onDisk).toEqual([...LH_ALIPAY_COMPONENTS].sort())
  })

  it('每个注册组件都有四件套（ts/json/axml）与工厂函数', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const dir = resolveInRoot(componentRoot(name))
      const tsFile = path.join(dir, `${name}.ts`)
      expect(fs.existsSync(tsFile), `${tsFile} 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.json`)), `${name}.json 缺失`).toBe(true)
      expect(fs.existsSync(path.join(dir, `${name}.axml`)), `${name}.axml 缺失`).toBe(true)
      expect(FACTORIES[name], `${name} 未导出 createLh*Options 工厂`).toBeDefined()
    }
  })

  it('组件 json 声明符合四件套约定（component + shared + addGlobalClass）', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const file = resolveInRoot(`${componentRoot(name)}/${name}.json`)
      const json = JSON.parse(fs.readFileSync(file, 'utf-8'))
      expect(json.component, `${name} json 缺 component`).toBe(true)
      expect(json.styleIsolation, `${name} json styleIsolation 应为 shared`).toBe('shared')
      expect(json.addGlobalClass, `${name} json 缺 addGlobalClass`).toBe(true)
    }
  })

  it('组件 json 不得声明 virtualHost（支付宝不支持，见 AGENTS 五.3）', () => {
    for (const name of [...LH_ALIPAY_COMPONENTS, ...LH_ALIPAY_HOSTS]) {
      const file = resolveInRoot(`${componentRoot(name)}/${name}.json`)
      const json = JSON.parse(fs.readFileSync(file, 'utf-8'))
      expect(json.virtualHost, `${name} json 不得声明 virtualHost（支付宝平台差异）`).toBeUndefined()
    }
  })
})

describe('properties 默认值与 logic 层常量一致（防漂移）', () => {
  it('lh-button 默认 type=default / loading=false / disabled=false', () => {
    const props = createLhButtonOptions().properties as Record<string, { value?: unknown }>
    expect(props.type?.value).toBe('default')
    expect(props.loading?.value).toBe(false)
    expect(props.disabled?.value).toBe(false)
  })

  it('lh-switch 默认 checked=false', () => {
    const props = createLhSwitchOptions().properties as Record<string, { value?: unknown }>
    expect(props.checked?.value).toBe(false)
  })

  it('lh-input 默认 value 空串 / label-position=float', () => {
    const props = createLhInputOptions().properties as Record<string, { value?: unknown }>
    expect(props.value?.value).toBe('')
    expect(props['label-position']?.value).toBe('float')
  })

  it('lh-dialog 默认 lockScroll / closeOnClickModal', () => {
    const props = createLhDialogOptions().properties as Record<string, { value?: unknown }>
    expect(props['lock-scroll']?.value).toBe(true)
    expect(props['close-on-click-modal']?.value).toBe(true)
  })

  it('M-a2 布局与基础组件默认值与 logic 层常量一致', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhDividerOptions).direction?.value).toBe('horizontal')
    expect(read(createLhSpaceOptions).size?.value).toBe('medium')
    expect(read(createLhRowOptions).justify?.value).toBe('start')
    expect(read(createLhColOptions).span?.value).toBe(24)
    expect(read(createLhLayoutOptions).direction?.value).toBe('horizontal')
    expect(read(createLhAvatarOptions).shape?.value).toBe('circle')
    expect(read(createLhBadgeOptions).type?.value).toBe('danger')
    expect(read(createLhCardOptions).shadow?.value).toBe('always')
    expect(read(createLhImageOptions).fit?.value).toBe('cover')
  })

  it('布局容器壳默认带 extra-class 空串（自定义类名合并入口）', () => {
    const read = (factory: () => { properties?: Record<string, unknown> }) =>
      factory().properties as Record<string, { value?: unknown }>
    expect(read(createLhHeaderOptions)['extra-class']?.value).toBe('')
    expect(read(createLhAsideOptions)['extra-class']?.value).toBe('')
    expect(read(createLhMainOptions)['extra-class']?.value).toBe('')
    expect(read(createLhFooterOptions)['extra-class']?.value).toBe('')
  })
})
