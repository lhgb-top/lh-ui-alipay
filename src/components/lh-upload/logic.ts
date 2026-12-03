/**
 * lh-upload 组件逻辑胶水（引 share core upload 纯函数）
 *
 * 【契约】与 plus / uniapp 的 Upload 对齐：file-list（受控文件列表）/ accept /
 * max-size / max-count / disabled / deletable / count / size-type / source-type /
 * preview / hint；事件 change / remove / exceed / reject / error / preview。
 * share 的 isFileRejected（accept 规则）、exceedsMaxCount、normalizeUploadAccept、
 * createUploadUid（带 typeof 守卫降级）、formatFileSize、patchUploadFile /
 * removeUploadFile（按 uid 增删改）、getUploadClassNames / getUploadFileClassNames、
 * getUploadDropzoneAria 是真源并原样复用。
 *
 * 【File API 替换方案】（浏览器 API 局部绑定的端上改造）
 * - share 的 createUploadFile(file: File) / exceedsMaxSize(file: File) 入参是
 *   浏览器 File 对象；支付宝小程序没有该类型（tsconfig 亦无 DOM lib，File 名
 *   在本仓不存在）。端上文件模型换成小程序结构 LhAlipayUploadFile：
 *   { uid, name, size, path, status, percent }——path 是 my.chooseImage 返回的
 *   本地临时路径（替代 share 的 LhUploadFile.raw?: File）；状态沿用 share
 *   LhUploadFileStatus 枚举（ready/uploading/success/fail，任务描述的
 *   done/error 对应 share 的 success/fail），使 getUploadFileClassNames 原样复用。
 * - createUploadFile 的端上等价物是 createUploadFileItem(chosen, uid?)：
 *   把 my.chooseImage 归一化后的 { name, size, path } 包成上传项；
 *   exceedsMaxSize 的端上等价物是 exceedsAlipayFileSize(size, maxSize)——
 *   share 函数运行时只读取 .size，以 { size } 结构桥接调用（同款判定、同款
 *   Number.isFinite 守卫，不在仓内复制判定逻辑——红线 1：logic 层零副本）。
 * - crypto.randomUUID 有 typeof 守卫，端上无 crypto 时走降级分支
 *   （时间戳 + 随机数），uid 永远由 createUploadUid 生成（share 真源）。
 * - type 字段：小程序不返回 MIME，isFileRejected 的 MIME 通配（image/*）比对用
 *   文件名后缀推导的 guessFileMime(name)（已知图片扩展名 → image/*，其余
 *   application/octet-stream）；扩展名规则（.png）直接比对文件名，不需要 MIME。
 *
 * 【平台差异登记】
 * - 选图走 my.chooseImage（count / size-type / source-type 透传 prop）；
 *   accept **不映射到 my.chooseImage 参数**（该 API 无 accept 形参），仅作
 *   端内 isFileRejected 校验（核心层是最后一道防线，与 H5 同口径）。
 * - 上传动作为**占位**：选中的文件以 status='ready' 入列并发 change 事件携带
 *   文件列表，真实上传由使用方实现（端上无统一上传封装）；使用方可经
 *   selectComponent 调用组件 patchFile(uid, patch)（share patchUploadFile 真源）
 *   回写 uploading / percent / success(url) / fail(error)。
 * - 预览：preview 开启时点按文件行调 my.previewImage 预览 path（同 lh-image
 *   先例，current 传 urls 下标）。
 * - 拖拽上传（dragOver / .lh-upload--dragover / .lh-upload__input）与图片裁剪等
 *   H5 功能不支持：dragOver 恒 false 传入 getUploadClassNames（类名契约保留），
 *   .lh-upload__input 是隐藏 input 的 H5 专属结构，模板不渲染。
 * - 数量上限：max-count（>0 生效）→ 选图前判满（发 exceed 事件）并把
 *   my.chooseImage 的 count 钳到剩余配额；并发去重按 path（同一本地路径
 *   不重复入列）。
 * - file-list 传入（!== undefined）即受控，选择 / 移除 / 更新只发 change 事件；
 *   未传时组件自持内部列表（同 lh-collapse 双模式先例）。
 */
import {
  LH_UPLOAD_MAX_SIZE,
  createUploadUid,
  exceedsMaxCount,
  exceedsMaxSize,
  formatFileSize,
  getUploadClassNames,
  getUploadDropzoneAria,
  getUploadFileClassNames,
  isFileRejected,
  normalizeUploadAccept,
  patchUploadFile,
  removeUploadFile,
} from '@lh-ui/share/lib/core/upload/logic'
/** 复用 share 的默认大小上限常量（组件层 / 使用方直接消费，xs 走 import 真源） */
export { LH_UPLOAD_MAX_SIZE }
import type { LhUploadFileStatus } from '@lh-ui/share/lib/core/upload/types'
import { lhlocale } from '@lh-ui/share/lib/locales/locale'

/** 端上文件项（替代 share LhUploadFile：raw?: File → path: string） */
export interface LhAlipayUploadFile {
  /** 唯一标识（createUploadUid 生成，或使用方提供） */
  uid: string
  /** 文件名（my.chooseImage 的 tempFiles.name，缺失时由路径推导） */
  name: string
  /** 字节大小（tempFiles.size，缺失为 0；与 share 口径一致） */
  size: number
  /** 小程序本地路径（my.chooseImage 的 apFilePaths[i]，替代 File.raw） */
  path: string
  /** 状态（share LhUploadFileStatus 枚举：ready / uploading / success / fail） */
  status: LhUploadFileStatus
  /** 上传进度 0-100 */
  percent: number
  /** 服务端返回地址（成功时） */
  url?: string
  /** 失败原因 */
  error?: string
}

/** my.chooseImage 结果归一化后的选择文件（端侧文件模型入口） */
export interface LhUploadChosenFile {
  /** 文件名 */
  name: string
  /** 字节大小 */
  size: number
  /** 本地临时路径 */
  path: string
}

/** 上传组件的属性 */
export interface LhUploadProps {
  /** 文件列表（受控：!== undefined 即受控；未传时组件自持内部列表） */
  fileList: LhAlipayUploadFile[] | undefined
  /** 接受的文件类型（'.png' / 'image/*' / 'image/png'，逗号分隔字符串或数组） */
  accept: string | string[] | undefined
  /** 大小上限（字节，默认 share LH_UPLOAD_MAX_SIZE=5MB；非有限数视为无限制） */
  maxSize: number | undefined
  /** 数量上限（0 / 负数不限制） */
  maxCount: number
  /** 是否禁用（触发器不响应 + --disabled 类） */
  disabled: boolean
  /** 是否可删除（文件行 ✕ 按钮） */
  deletable: boolean
  /** my.chooseImage 单次可选数量上限（还会被 max-count 剩余配额钳制） */
  count: number
  /** my.chooseImage sizeType（original / compressed） */
  sizeType: string[]
  /** my.chooseImage sourceType（camera / album） */
  sourceType: string[]
  /** 点按文件行是否用 my.previewImage 预览 path */
  preview: boolean
  /** 触发器下方提示文案 */
  hint: string
  /** 触发器文案（空串走 share locale 的 upload.select） */
  triggerText: string
}

/** 默认值与 plus / uniapp 的 withDefaults 对齐 */
export const LH_UPLOAD_DEFAULTS: LhUploadProps = {
  fileList: undefined,
  accept: undefined,
  maxSize: LH_UPLOAD_MAX_SIZE,
  maxCount: 0,
  disabled: false,
  deletable: true,
  count: 5,
  sizeType: ['original', 'compressed'],
  sourceType: ['camera', 'album'],
  preview: true,
  hint: '',
  triggerText: '',
}

/** 已知图片扩展名 → MIME（小程序不返回 MIME，端上由后缀推导供 accept 通配校验） */
const EXT_MIME_MAP: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  bmp: 'image/bmp',
  svg: 'image/svg+xml',
}

/**
 * 由文件名推导 MIME（isFileRejected 的 image/* 通配比对需要）：
 * 已知图片扩展名 → image/*，其余回退 application/octet-stream。
 */
export function guessFileMime(name: string): string {
  const dot = name.lastIndexOf('.')
  const ext = dot >= 0 ? name.slice(dot + 1).toLowerCase() : ''
  return EXT_MIME_MAP[ext] ?? 'application/octet-stream'
}

/** my.chooseImage 结果归一化（apFilePaths 与 tempFiles 按下标对齐） */
export function normalizeChosenFiles(
  apFilePaths: string[],
  tempFiles?: Array<{ name?: string; size?: number; path?: string }>,
): LhUploadChosenFile[] {
  return apFilePaths.map((path, index) => {
    const meta = tempFiles?.[index]
    const fallbackName = path.split('/').pop() || path
    return {
      name: meta?.name ? String(meta.name) : fallbackName,
      size: typeof meta?.size === 'number' ? meta.size : 0,
      path,
    }
  })
}

/**
 * 生效的文件列表：
 * 受控（fileList !== undefined）取 props 值，非受控取组件内部状态。
 */
export function resolveUploadFiles(
  props: LhUploadProps,
  innerFiles: LhAlipayUploadFile[] = [],
): LhAlipayUploadFile[] {
  return props.fileList !== undefined ? props.fileList : innerFiles
}

/** 触发器文案：triggerText 优先，空串走 share locale upload.select */
export function getTriggerText(props: LhUploadProps): string {
  return props.triggerText || lhlocale.t('upload.select')
}

/** 触发器无障碍属性（share getUploadDropzoneAria 真源：role=button + aria-disabled） */
export function getTriggerAria(disabled: boolean): { role: string; ariaDisabled: boolean } {
  const attrs = getUploadDropzoneAria(disabled)
  return {
    role: String(attrs.role ?? 'button'),
    ariaDisabled: attrs['aria-disabled'] === true,
  }
}

/**
 * 把端侧选择文件包成上传项（createUploadFile 的 File 版本在端上不可用，
 * uid 走 share createUploadUid 真源：crypto.randomUUID 有 typeof 守卫，
 * 无 crypto 的环境自动降级为时间戳 + 随机数）。
 */
export function createUploadFileItem(
  file: LhUploadChosenFile,
  uid: string = createUploadUid(),
): LhAlipayUploadFile {
  return {
    uid,
    name: file.name,
    size: file.size,
    path: file.path,
    status: 'ready',
    percent: 0,
  }
}

/**
 * 超限判定（share exceedsMaxSize 同款：Number.isFinite 守卫 + 字节比较）：
 * share 函数运行时只读取 .size，端上以 { size } 结构桥接调用，
 * 判定逻辑仍是 share 真源（不持有副本，红线 1）。
 */
export function exceedsAlipayFileSize(size: number, maxSize: number): boolean {
  return exceedsMaxSize({ size } as unknown as Parameters<typeof exceedsMaxSize>[0], maxSize)
}

/** 数量是否已满（share exceedsMaxCount 真源：maxCount<=0 不限制） */
export function isCountFull(files: LhAlipayUploadFile[], maxCount: number): boolean {
  return exceedsMaxCount(files.length, maxCount)
}

/** my.chooseImage 的 count：prop count 钳到剩余配额（maxCount<=0 时封顶支付宝上限 9） */
export function getChooseCount(props: LhUploadProps, files: LhAlipayUploadFile[]): number {
  const remain = props.maxCount > 0 ? props.maxCount - files.length : 9
  return Math.max(1, Math.min(props.count, remain))
}

/** 三道校验的结果（accept / 大小 / path 并发去重） */
export interface LhUploadFilterResult {
  /** 通过校验、可追加的文件项 */
  accepted: LhAlipayUploadFile[]
  /** 被 accept 规则拒绝的（share isFileRejected 真源） */
  rejectedByAccept: LhUploadChosenFile[]
  /** 超出大小上限的 */
  oversize: LhUploadChosenFile[]
  /** 与已选列表 path 重复被去重的（并发去重） */
  duplicated: LhUploadChosenFile[]
}

/**
 * 选择文件过滤主链路（纯函数，可直接喂单测）：
 * accept → 大小 → path 去重，接受的文件经 createUploadFileItem 落成上传项。
 */
export function filterChosenFiles(
  chosen: LhUploadChosenFile[],
  currentFiles: LhAlipayUploadFile[],
  accept: string[],
  maxSize: number,
): LhUploadFilterResult {
  const result: LhUploadFilterResult = {
    accepted: [],
    rejectedByAccept: [],
    oversize: [],
    duplicated: [],
  }
  const existingPaths = new Set(currentFiles.map((file) => file.path))
  for (const file of chosen) {
    if (isFileRejected({ name: file.name, type: guessFileMime(file.name) }, accept)) {
      result.rejectedByAccept.push(file)
      continue
    }
    if (exceedsAlipayFileSize(file.size, maxSize)) {
      result.oversize.push(file)
      continue
    }
    if (existingPaths.has(file.path)) {
      result.duplicated.push(file)
      continue
    }
    existingPaths.add(file.path)
    result.accepted.push(createUploadFileItem(file))
  }
  return result
}

/** 归一 accept 输入（share normalizeUploadAccept 真源：数组 / 逗号字符串 / 空值） */
export function normalizeAccept(props: LhUploadProps): string[] {
  return normalizeUploadAccept(props.accept)
}

/**
 * 更新某个文件项（不可变，share patchUploadFile 原样复用：
 * 运行时仅按 uid map + 浅合并，端上文件模型与其结构同构，仅类型形态差异）。
 */
export function patchUploadFileItem(
  files: LhAlipayUploadFile[],
  uid: string,
  patch: Partial<LhAlipayUploadFile>,
): LhAlipayUploadFile[] {
  return patchUploadFile(
    files,
    uid,
    patch as Parameters<typeof patchUploadFile>[2],
  ) as unknown as LhAlipayUploadFile[]
}

/** 移除某个文件项（share removeUploadFile 原样复用） */
export function removeUploadFileItem(files: LhAlipayUploadFile[], uid: string): LhAlipayUploadFile[] {
  return removeUploadFile(files, uid) as unknown as LhAlipayUploadFile[]
}

/** 容器类名（share getUploadClassNames 真源；端上无拖拽，dragOver 恒 false） */
export function getUploadClasses(props: LhUploadProps): string[] {
  return getUploadClassNames({ dragOver: false, disabled: props.disabled })
}

/** setData-ready 的文件行视图（share getUploadFileClassNames / formatFileSize 真源） */
export interface LhUploadFileView {
  /** a:key 用 */
  key: string
  /** uid（事件回传用） */
  uid: string
  /** 文件名 */
  name: string
  /** 人类可读大小 */
  sizeText: string
  /** 状态（模板按状态渲染进度条 / 成功标记 / 错误文案） */
  status: LhUploadFileStatus
  /** 上传进度 0-100 */
  percent: number
  /** 是否可删除 */
  removable: boolean
  /** 失败原因（空串不渲染） */
  error: string
  /** 类名字符串（lh-upload__file + --status 修饰） */
  classes: string
}

export function buildUploadFileViews(
  files: LhAlipayUploadFile[],
  props: LhUploadProps,
): LhUploadFileView[] {
  const removable = props.deletable && !props.disabled
  return files.map((file) => ({
    key: file.uid,
    uid: file.uid,
    name: file.name,
    sizeText: formatFileSize(file.size),
    status: file.status,
    percent: file.percent,
    removable,
    error: file.error ?? '',
    classes: getUploadFileClassNames(file.status).join(' '),
  }))
}

/** 预览地址列表：优先 url（服务端地址），回退 path（本地临时路径） */
export function getPreviewUrls(files: LhAlipayUploadFile[]): string[] {
  return files.map((file) => file.url || file.path)
}

/** buildViewState：setData-ready 的完整视图状态（类名 + 触发器 + 文件行 + 内部列表快照） */
export function buildUploadViewState(props: LhUploadProps, innerFiles: LhAlipayUploadFile[] = []) {
  const files = resolveUploadFiles(props, innerFiles)
  const triggerAria = getTriggerAria(props.disabled)
  return {
    classes: getUploadClasses(props),
    triggerRole: triggerAria.role,
    triggerAriaDisabled: triggerAria.ariaDisabled,
    triggerText: getTriggerText(props),
    hint: props.hint ?? '',
    fileViews: buildUploadFileViews(files, props),
    innerFiles: files,
  }
}
