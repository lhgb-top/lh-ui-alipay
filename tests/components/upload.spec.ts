/**
 * lh-upload 逻辑层单测（share core upload 契约的端侧包装）
 */
import { describe, expect, it } from 'vitest'
import {
  LH_UPLOAD_DEFAULTS,
  buildUploadFileViews,
  buildUploadViewState,
  createUploadFileItem,
  exceedsAlipayFileSize,
  filterChosenFiles,
  getChooseCount,
  getPreviewUrls,
  getTriggerAria,
  getTriggerText,
  guessFileMime,
  isCountFull,
  normalizeAccept,
  normalizeChosenFiles,
  patchUploadFileItem,
  removeUploadFileItem,
  resolveUploadFiles,
} from '../../src/components/lh-upload/logic'
import type {
  LhAlipayUploadFile,
  LhUploadChosenFile,
  LhUploadProps,
} from '../../src/components/lh-upload/logic'
import { LH_UPLOAD_MAX_SIZE } from '@lh-ui/share/lib/core/upload/logic'
import { getLhConfig, setLhConfig } from '../../src/config-provider/config'

const base: LhUploadProps = { ...LH_UPLOAD_DEFAULTS }

const chosen = (overrides: Partial<LhUploadChosenFile> = {}): LhUploadChosenFile => ({
  name: 'photo.jpg',
  size: 1024,
  path: 'alipay://tmp/photo.jpg',
  ...overrides,
})

/** 已有文件列表（带 uid 的端上模型，path 为本地临时路径） */
const existingFiles: LhAlipayUploadFile[] = [
  {
    uid: 'u1',
    name: 'a.png',
    size: 2048,
    path: 'alipay://tmp/a.png',
    status: 'ready',
    percent: 0,
  },
]

describe('lh-upload logic', () => {
  it('默认值与 LH_UPLOAD_DEFAULTS 一致（share / plus 常量对齐）', () => {
    expect(LH_UPLOAD_DEFAULTS.fileList).toBeUndefined()
    expect(LH_UPLOAD_DEFAULTS.accept).toBeUndefined()
    // max-size 默认走 share 的 LH_UPLOAD_MAX_SIZE（5MB）真源
    expect(LH_UPLOAD_DEFAULTS.maxSize).toBe(LH_UPLOAD_MAX_SIZE)
    expect(LH_UPLOAD_DEFAULTS.maxSize).toBe(5 * 1024 * 1024)
    expect(LH_UPLOAD_DEFAULTS.maxCount).toBe(0)
    expect(LH_UPLOAD_DEFAULTS.disabled).toBe(false)
    expect(LH_UPLOAD_DEFAULTS.deletable).toBe(true)
    expect(LH_UPLOAD_DEFAULTS.count).toBe(5)
    expect(LH_UPLOAD_DEFAULTS.preview).toBe(true)
    expect(LH_UPLOAD_DEFAULTS.sizeType).toEqual(['original', 'compressed'])
    expect(LH_UPLOAD_DEFAULTS.sourceType).toEqual(['camera', 'album'])
  })

  it('normalizeChosenFiles：my.chooseImage 结果归一（name 走 basename、size 走 tempFiles）', () => {
    const files = normalizeChosenFiles(
      ['alipay://tmp/x/y.jpg', 'alipay://tmp/z.png'],
      [{ name: '自定义名.jpg', size: 100 }, { size: 200 }],
    )
    expect(files).toEqual([
      { name: '自定义名.jpg', size: 100, path: 'alipay://tmp/x/y.jpg' },
      { name: 'z.png', size: 200, path: 'alipay://tmp/z.png' },
    ])
    // tempFiles 缺失：name 由路径推导、size 为 0
    const fallback = normalizeChosenFiles(['alipay://tmp/no-ext'])
    expect(fallback).toEqual([{ name: 'no-ext', size: 0, path: 'alipay://tmp/no-ext' }])
  })

  it('guessFileMime：小程序不返回 MIME，由后缀推导（accept 通配校验用）', () => {
    expect(guessFileMime('a.png')).toBe('image/png')
    expect(guessFileMime('a.JPG')).toBe('image/jpeg')
    expect(guessFileMime('x.jpeg')).toBe('image/jpeg')
    expect(guessFileMime('a.gif')).toBe('image/gif')
    expect(guessFileMime('noext')).toBe('application/octet-stream')
    expect(guessFileMime('a.txt')).toBe('application/octet-stream')
  })

  it('createUploadFileItem：端上文件模型（path 替代 File.raw）+ uid 唯一性', () => {
    const file = createUploadFileItem(chosen())
    expect(file).toEqual({
      uid: file.uid,
      name: 'photo.jpg',
      size: 1024,
      path: 'alipay://tmp/photo.jpg',
      status: 'ready',
      percent: 0,
    })
    expect(file.uid.startsWith('lh-upload-')).toBe(true)

    // uid 唯一性：crypto.randomUUID 有 typeof 守卫，端上无 crypto 走降级分支
    // （时间戳 + 随机数），100 次生成不重号
    const uids = new Set<string>()
    for (let i = 0; i < 100; i += 1) {
      uids.add(createUploadFileItem(chosen()).uid)
    }
    expect(uids.size).toBe(100)

    // 指定 uid 透传（使用方已有标识时）
    expect(createUploadFileItem(chosen(), 'mine').uid).toBe('mine')
  })

  it('exceedsAlipayFileSize：share exceedsMaxSize 同款判定（Number.isFinite 守卫）', () => {
    expect(exceedsAlipayFileSize(6 * 1024 * 1024, LH_UPLOAD_MAX_SIZE)).toBe(true)
    expect(exceedsAlipayFileSize(5 * 1024 * 1024, LH_UPLOAD_MAX_SIZE)).toBe(false)
    expect(exceedsAlipayFileSize(1, LH_UPLOAD_MAX_SIZE)).toBe(false)
    // maxSize 非有限数视为无限制
    expect(exceedsAlipayFileSize(9999999, Number.NaN)).toBe(false)
    expect(exceedsAlipayFileSize(9999999, Number.POSITIVE_INFINITY)).toBe(false)
  })

  it('filterChosenFiles：accept 类型拒绝主路径（share isFileRejected 原样复用）', () => {
    // 扩展名规则比文件名
    const ext = filterChosenFiles([chosen(), chosen({ name: 'doc.txt', path: 'p://t.txt' })], [], ['.jpg'], 10 * 1024)
    expect(ext.accepted).toHaveLength(1)
    expect(ext.accepted[0].name).toBe('photo.jpg')
    expect(ext.rejectedByAccept.map((f) => f.name)).toEqual(['doc.txt'])

    // 通配规则 image/* 比对推导出的 MIME
    const wildcard = filterChosenFiles(
      [chosen({ name: 'a.png', path: 'p://a.png' }), chosen({ name: 'b.txt', path: 'p://b.txt' })],
      [],
      ['image/*'],
      10 * 1024,
    )
    expect(wildcard.accepted.map((f) => f.name)).toEqual(['a.png'])
    expect(wildcard.rejectedByAccept.map((f) => f.name)).toEqual(['b.txt'])

    // 具体 MIME
    const mime = filterChosenFiles([chosen({ name: 'a.png' }), chosen({ name: 'b.gif' })], [], ['image/png'], 10 * 1024)
    expect(mime.accepted).toHaveLength(1)
    expect(mime.accepted[0].name).toBe('a.png')

    // 大小写不敏感 + 空 accept 放行全部
    const ci = filterChosenFiles([chosen({ name: 'A.JPG' })], [], ['.JPG'], 10 * 1024)
    expect(ci.accepted).toHaveLength(1)
    expect(filterChosenFiles([chosen()], [], [], 10 * 1024).rejectedByAccept).toHaveLength(0)
  })

  it('filterChosenFiles：超限拒绝（大小分桶，exceedsAlipayFileSize 判定）', () => {
    const result = filterChosenFiles(
      [chosen({ size: 100 }), chosen({ size: 5 * 1024 * 1024 + 1 }), chosen({ size: 200, path: 'alipay://tmp/c.jpg' })],
      [],
      [],
      LH_UPLOAD_MAX_SIZE,
    )
    expect(result.accepted.map((f) => f.size)).toEqual([100, 200])
    expect(result.oversize.map((f) => f.size)).toEqual([5 * 1024 * 1024 + 1])
    expect(result.rejectedByAccept).toHaveLength(0)
  })

  it('filterChosenFiles：并发去重（同一 path 不重复入列）', () => {
    // 同一批选择里相同 path（并发两次 chooseImage 或 chooseImage 返回重复项）
    const result = filterChosenFiles([chosen(), chosen(), chosen()], existingFiles, [], LH_UPLOAD_MAX_SIZE)
    expect(result.accepted).toHaveLength(1)
    expect(result.accepted[0].path).toBe('alipay://tmp/photo.jpg')
    expect(result.duplicated.map((f) => f.path)).toEqual([
      'alipay://tmp/photo.jpg',
      'alipay://tmp/photo.jpg',
    ])
    // 与已选列表 path 重复同样去重
    const again = filterChosenFiles([existingFiles[0] && chosen({ path: 'alipay://tmp/a.png' })], existingFiles, [], LH_UPLOAD_MAX_SIZE)
    expect(again.accepted).toHaveLength(0)
    expect(again.duplicated).toHaveLength(1)
  })

  it('filterChosenFiles：accept → 大小 → 去重 三道校验顺序（类型拒绝不进入大小桶）', () => {
    const result = filterChosenFiles(
      [chosen({ name: 'a.txt', size: 9999999 })],
      [],
      ['.jpg'],
      LH_UPLOAD_MAX_SIZE,
    )
    expect(result.rejectedByAccept).toHaveLength(1)
    expect(result.oversize).toHaveLength(0)
    expect(result.accepted).toHaveLength(0)
  })

  it('patchUploadFileItem：不可变更新（share patchUploadFile 原样复用）', () => {
    const files = [...existingFiles]
    const next = patchUploadFileItem(files, 'u1', { status: 'uploading', percent: 50 })
    expect(next).not.toBe(files)
    expect(files[0].status).toBe('ready') // 原数组不变
    expect(next[0]).toMatchObject({ uid: 'u1', status: 'uploading', percent: 50 })
    // 端上模型字段保留（path 不丢）
    expect(next[0].path).toBe('alipay://tmp/a.png')

    // 未命中 uid 原样返回新数组（项不变）
    const miss = patchUploadFileItem(files, 'nope', { status: 'success', url: 'https://x/a.png' })
    expect(miss[0].status).toBe('ready')

    // success / url / error 回写（上传占位动作的使用方通路）
    const done = patchUploadFileItem(next, 'u1', { status: 'success', percent: 100, url: 'https://x/a.png' })
    expect(done[0]).toMatchObject({ status: 'success', percent: 100, url: 'https://x/a.png' })
    const failed = patchUploadFileItem(next, 'u1', { status: 'fail', error: '网络错误' })
    expect(failed[0]).toMatchObject({ status: 'fail', error: '网络错误' })
  })

  it('removeUploadFileItem：按 uid 移除（share removeUploadFile 原样复用）', () => {
    const two: LhAlipayUploadFile[] = [
      ...existingFiles,
      { uid: 'u2', name: 'b.jpg', size: 3, path: 'p://b.jpg', status: 'ready', percent: 0 },
    ]
    const next = removeUploadFileItem(two, 'u1')
    expect(next.map((f) => f.uid)).toEqual(['u2'])
    expect(removeUploadFileItem(two, 'nope')).toEqual(two)
  })

  it('isCountFull / getChooseCount：数量上限钳制（share exceedsMaxCount 真源）', () => {
    // maxCount<=0 不限制
    expect(isCountFull([...existingFiles, ...existingFiles], 0)).toBe(false)
    expect(isCountFull(existingFiles, 1)).toBe(true)
    expect(isCountFull([], 1)).toBe(false)

    // 无数量限制时按 count 原值（chooseImage 单次可选数）
    expect(getChooseCount({ ...base, count: 5 }, existingFiles)).toBe(5)
    // count 钳到剩余配额
    expect(getChooseCount({ ...base, maxCount: 3, count: 5 }, existingFiles)).toBe(2)
    expect(getChooseCount({ ...base, maxCount: 2, count: 5 }, existingFiles)).toBe(1)
    expect(getChooseCount({ ...base, maxCount: 1, count: 5 }, [])).toBe(1)
    // count 超过支付宝 chooseImage 单次上限 9 时封顶
    expect(getChooseCount({ ...base, count: 20 }, [])).toBe(9)
  })

  it('resolveUploadFiles：受控 / 非受控双模式', () => {
    expect(resolveUploadFiles({ ...base, fileList: existingFiles }, [])).toBe(existingFiles)
    expect(resolveUploadFiles({ ...base }, existingFiles)).toBe(existingFiles)
  })

  it('buildUploadFileViews：类名按状态修饰（share getUploadFileClassNames 真源）', () => {
    const files: LhAlipayUploadFile[] = [
      { uid: 'a', name: 'x', size: 1024, path: 'p://x', status: 'uploading', percent: 40 },
      { uid: 'b', name: 'y', size: 1024, path: 'p://y', status: 'success', percent: 100 },
      { uid: 'c', name: 'z', size: 1024, path: 'p://z', status: 'fail', percent: 0, error: '超时' },
    ]
    const views = buildUploadFileViews(files, { ...base })
    expect(views[0].classes).toBe('lh-upload__file lh-upload__file--uploading')
    expect(views[1].classes).toBe('lh-upload__file lh-upload__file--success')
    expect(views[2].classes).toBe('lh-upload__file lh-upload__file--fail')
    // share formatFileSize 真源
    expect(views[0].sizeText).toBe('1.0 KB')
    // deletable / disabled 控制 ✕ 按钮
    expect(views.map((v) => v.removable)).toEqual([true, true, true])
    const disabled = buildUploadFileViews(files, { ...base, disabled: true })
    expect(disabled.every((v) => v.removable === false)).toBe(true)
    const notDeletable = buildUploadFileViews(files, { ...base, deletable: false })
    expect(notDeletable.every((v) => v.removable === false)).toBe(true)
    // 失败原因单独走 .lh-upload__file-error 文案
    expect(views[2].error).toBe('超时')
    expect(views[0].error).toBe('')
  })

  it('容器类名：disabled 挂 --disabled（share getUploadClassNames 真源，端上无拖拽）', () => {
    const enabled = buildUploadViewState({ ...base })
    expect(enabled.classes).toEqual(['lh-upload'])
    expect(buildUploadViewState({ ...base, disabled: true }).classes).toContain('lh-upload--disabled')
  })

  it('触发器文案走 share locale，triggerText 优先（getTriggerText）', () => {
    expect(getTriggerText({ ...base })).toBeTruthy()
    expect(getTriggerText({ ...base, triggerText: '点击上传' })).toBe('点击上传')
  })

  it('触发器 aria 来自 share getUploadDropzoneAria（role=button + aria-disabled）', () => {
    expect(getTriggerAria(false)).toEqual({ role: 'button', ariaDisabled: false })
    expect(getTriggerAria(true)).toEqual({ role: 'button', ariaDisabled: true })
    const view = buildUploadViewState({ ...base, disabled: true })
    expect(view.triggerRole).toBe('button')
    expect(view.triggerAriaDisabled).toBe(true)
  })

  it('getPreviewUrls：url 优先、path 兜底（my.previewImage 预览用）', () => {
    const files: LhAlipayUploadFile[] = [
      { uid: 'a', name: 'x', size: 1, path: 'p://x', status: 'ready', percent: 0 },
      {
        uid: 'b',
        name: 'y',
        size: 1,
        path: 'p://y',
        status: 'success',
        percent: 100,
        url: 'https://cdn/y.png',
      },
    ]
    expect(getPreviewUrls(files)).toEqual(['p://x', 'https://cdn/y.png'])
  })

  it('buildUploadViewState：setData-ready 切面（类名 / 文件行 / 内部列表快照）', () => {
    const origin = getLhConfig().zIndex
    setLhConfig({ zIndex: 3000 })
    try {
      const view = buildUploadViewState({ ...base, hint: '只能选图' }, existingFiles)
      expect(view.hint).toBe('只能选图')
      expect(view.fileViews).toHaveLength(1)
      expect(view.fileViews[0]).toMatchObject({ key: 'u1', uid: 'u1', name: 'a.png' })
      expect(view.innerFiles).toBe(existingFiles)
      // 受控 fileList 时内部状态快照跟随 props
      const controlled = buildUploadViewState({ ...base, fileList: existingFiles }, [])
      expect(controlled.innerFiles).toBe(existingFiles)
    } finally {
      setLhConfig({ zIndex: origin })
    }
  })

  it('normalizeAccept：share normalizeUploadAccept 真源（数组 / 逗号字符串 / 空值）', () => {
    expect(normalizeAccept({ ...base })).toEqual([])
    expect(normalizeAccept({ ...base, accept: '.jpg, image/*' })).toEqual(['.jpg', 'image/*'])
    // 数组形态补净化：JS 侧运行时可达的脏元素（undefined）同样被过滤
    expect(
      normalizeAccept({ ...base, accept: ['.jpg', undefined as unknown as string, '  ', 'image/png'] }),
    ).toEqual(['.jpg', 'image/png'])
  })

  it('端上模型字段满足 setData 纯数据要求（无 File / 函数）', () => {
    const view = buildUploadViewState({ ...base }, existingFiles)
    const file = (view.innerFiles as LhAlipayUploadFile[])[0]
    expect(file).not.toHaveProperty('raw')
    expect(typeof file.path).toBe('string')
    expect(Array.isArray(view.fileViews)).toBe(true)
  })
})
