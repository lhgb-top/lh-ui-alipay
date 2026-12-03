/**
 * lh-upload —— 支付宝小程序原生 Upload 上传组件
 *
 * 【契约】props 与各端对齐：file-list（受控）/ accept / max-size / max-count /
 * disabled / deletable / count / size-type / source-type / preview / hint；
 * 事件 change / remove / exceed / reject / error / preview。
 * 类名、accept 校验、数量判定、uid 生成、文件项增删改全部走 share core 纯函数
 * （logic 层包装，File API 替换方案见 logic.ts 头注释）。
 *
 * 【平台差异登记】
 * - 选图走 my.chooseImage（count / size-type / source-type 透传 prop；accept 不
 *   映射到原生参数——该 API 无 accept 形参，仅作端内 isFileRejected 校验）。
 * - 上传动作为**占位**：选中文件以 status='ready' 入列并发 change 携带文件列表，
 *   真实上传由使用方实现（端上无统一上传封装）；使用方可经 selectComponent
 *   调用 patchFile(uid, patch) 回写 uploading / percent / success(url) / fail(error)。
 * - 预览：preview 开启时点按文件行走 my.previewImage 预览 path。
 * - 拖拽上传 / 图片裁剪等 H5 功能不支持（dragOver 恒 false；.lh-upload__input 的
 *   隐藏 input 结构不渲染）。
 * - file-list 传入（!== undefined）即受控，选择 / 移除 / 更新只发 change 事件；
 *   未传时组件自持内部列表（同 lh-collapse 双模式先例）。
 * - count 钳制：max-count 有剩余配额时把 my.chooseImage 的 count 钳到配额，
 *   已满时点触发器发 exceed 事件并不再选图（并发去重按 path 在 logic 层完成）。
 */
import type { AlipayComponentOptions, AlipayComponentInstance, AlipayBaseEvent } from '../../types/alipay'
import {
  LH_UPLOAD_DEFAULTS,
  LH_UPLOAD_MAX_SIZE,
  buildUploadViewState,
  filterChosenFiles,
  getChooseCount,
  getPreviewUrls,
  isCountFull,
  normalizeAccept,
  normalizeChosenFiles,
  patchUploadFileItem,
  removeUploadFileItem,
  resolveUploadFiles,
} from './logic'
import type { LhAlipayUploadFile, LhUploadProps } from './logic'
import { normalizePropsKeys } from '../../utils/props'

/**
 * 支付宝全局 my API 子集（chooseImage / previewImage）。
 * 全局声明在 src/types/global.d.ts（未含 chooseImage），此处按本组件所需
 * 窄化声明，模块作用域内遮蔽；vitest / node 环境无 my 全局，消费侧以
 * typeof 守卫降级（同 lh-popover 先例）。零依赖约束：不引入小程序类型包。
 */
declare const my: {
  chooseImage(options: {
    count?: number
    sizeType?: string[]
    sourceType?: string[]
    success(res: {
      apFilePaths: string[]
      tempFiles?: Array<{ name?: string; size?: number; path?: string }>
    }): void
    fail(error: unknown): void
  }): void
  previewImage(options: { urls: string[]; current?: number }): void
} | undefined

/** 组件实例（追加本组件自定义方法） */
interface LhUploadInstance extends AlipayComponentInstance {
  buildViewState(props: LhUploadProps): Record<string, unknown>
  applyFiles(props: LhUploadProps, files: LhAlipayUploadFile[]): void
  onChooseSuccess(res: {
    apFilePaths: string[]
    tempFiles?: Array<{ name?: string; size?: number; path?: string }>
  }): void
  onChooseError(error: unknown): void
}

export function createLhUploadOptions(): AlipayComponentOptions {
  return {
    options: { multipleSlots: true, addGlobalClass: true, styleIsolation: 'shared' },

    properties: {
      // 受控列表用 undefined 表「未传」（非受控模式），type: null 同 lh-dropdown 的 z-index 先例
      'file-list': { type: Array, value: LH_UPLOAD_DEFAULTS.fileList },
      // 混合类型（string | string[]）用 type: null
      accept: { type: null, value: LH_UPLOAD_DEFAULTS.accept },
      'max-size': { type: Number, value: LH_UPLOAD_DEFAULTS.maxSize },
      'max-count': { type: Number, value: LH_UPLOAD_DEFAULTS.maxCount },
      disabled: { type: Boolean, value: LH_UPLOAD_DEFAULTS.disabled },
      deletable: { type: Boolean, value: LH_UPLOAD_DEFAULTS.deletable },
      count: { type: Number, value: LH_UPLOAD_DEFAULTS.count },
      'size-type': { type: Array, value: LH_UPLOAD_DEFAULTS.sizeType },
      'source-type': { type: Array, value: LH_UPLOAD_DEFAULTS.sourceType },
      preview: { type: Boolean, value: LH_UPLOAD_DEFAULTS.preview },
      hint: { type: String, value: LH_UPLOAD_DEFAULTS.hint },
      'trigger-text': { type: String, value: LH_UPLOAD_DEFAULTS.triggerText },
    },

    data: {
      classes: [] as string[],
      triggerRole: 'button',
      triggerAriaDisabled: false,
      triggerText: '',
      hint: '',
      fileViews: [] as Array<Record<string, unknown>>,
      // 非受控模式的内部文件列表（受控时始终被 props 覆盖，仅作 observers 兜底）
      innerFiles: [] as LhAlipayUploadFile[],
    },

    observers: {
      'file-list, accept, max-size, max-count, disabled, deletable, count, size-type, source-type, preview, hint, trigger-text':
        function (this: LhUploadInstance) {
          this.setData(
            this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhUploadProps),
          )
        },
    },

    lifetimes: {
      attached(this: LhUploadInstance) {
        this.setData(this.buildViewState(normalizePropsKeys(this.properties) as unknown as LhUploadProps))
      },
    },

    methods: {
      buildViewState(this: LhUploadInstance, props: LhUploadProps) {
        return buildUploadViewState(props, this.data.innerFiles as LhAlipayUploadFile[])
      },
      applyFiles(this: LhUploadInstance, props: LhUploadProps, files: LhAlipayUploadFile[]) {
        if (props.fileList !== undefined) {
          // 受控：仅抛事件，由外层决定是否回写 file-list
          this.triggerEvent('change', { fileList: files })
          return
        }
        // 非受控：落内部状态并重渲染，同步发 change
        this.setData(buildUploadViewState(props, files))
        this.triggerEvent('change', { fileList: files })
      },
      onTriggerTap(this: LhUploadInstance) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        if (props.disabled) return
        const files = resolveUploadFiles(props, this.data.innerFiles as LhAlipayUploadFile[])
        if (isCountFull(files, props.maxCount)) {
          this.triggerEvent('exceed', {
            limit: props.maxCount,
            count: getChooseCount(props, files),
            fileList: files,
          })
          return
        }
        if (typeof my === 'undefined' || typeof my.chooseImage !== 'function') return
        my.chooseImage({
          count: getChooseCount(props, files),
          sizeType: props.sizeType,
          sourceType: props.sourceType,
          success: (res) => this.onChooseSuccess(res),
          fail: (error) => this.onChooseError(error),
        })
      },
      onChooseSuccess(
        this: LhUploadInstance,
        res: { apFilePaths: string[]; tempFiles?: Array<{ name?: string; size?: number; path?: string }> },
      ) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const files = resolveUploadFiles(props, this.data.innerFiles as LhAlipayUploadFile[])
        const chosen = normalizeChosenFiles(res?.apFilePaths ?? [], res?.tempFiles)
        const { accepted, rejectedByAccept, oversize, duplicated } = filterChosenFiles(
          chosen,
          files,
          normalizeAccept(props),
          props.maxSize ?? LH_UPLOAD_MAX_SIZE,
        )
        if (rejectedByAccept.length > 0 || oversize.length > 0 || duplicated.length > 0) {
          this.triggerEvent('reject', { type: rejectedByAccept, size: oversize, duplicate: duplicated })
        }
        this.applyFiles(props, [...files, ...accepted])
      },
      onChooseError(this: LhUploadInstance, error: unknown) {
        this.triggerEvent('error', { error })
      },
      onFileTap(this: LhUploadInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        if (!props.preview) return
        const files = resolveUploadFiles(props, this.data.innerFiles as LhAlipayUploadFile[])
        const uid = String(e.currentTarget?.dataset?.uid ?? '')
        const file = files.find((item) => item.uid === uid)
        if (!file) return
        const urls = getPreviewUrls(files)
        const current = urls.indexOf(file.url || file.path)
        this.triggerEvent('preview', { file, urls, current })
        if (typeof my === 'undefined' || typeof my.previewImage !== 'function') return
        if (current >= 0) my.previewImage({ urls, current })
      },
      onRemoveTap(this: LhUploadInstance, e: AlipayBaseEvent) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const files = resolveUploadFiles(props, this.data.innerFiles as LhAlipayUploadFile[])
        const uid = String(e.currentTarget?.dataset?.uid ?? '')
        const file = files.find((item) => item.uid === uid)
        if (!file) return
        const next = removeUploadFileItem(files, uid)
        this.applyFiles(props, next)
        this.triggerEvent('remove', { file, fileList: next })
      },
      /**
       *按 uid 更新文件项（share patchUploadFile 真源）：
       *真实上传由使用方实现，上传进度 / 结果经 selectComponent 回写：
       *`this.selectComponent('.lh-upload').patchFile(uid, { status:'uploading', percent:50 })`
       */
      patchFile(this: LhUploadInstance, uid: string, patch: Partial<LhAlipayUploadFile>) {
        const props = normalizePropsKeys(this.properties) as unknown as LhUploadProps
        const files = resolveUploadFiles(props, this.data.innerFiles as LhAlipayUploadFile[])
        this.applyFiles(props, patchUploadFileItem(files, uid, patch))
      },
      noop() {},
    },
  }
}


// 运行时守卫：vitest / node 环境无 Component 全局函数；真实小程序环境正常注册
if (typeof Component === 'function') {
  Component(createLhUploadOptions())
}
