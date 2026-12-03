/**
 * lh-upload 类型（消费 share core upload types）
 *
 * 【File 替换登记】share 的 LhUploadFile.raw?: File 绑定浏览器 File API，
 * 端上文件模型 LhAlipayUploadFile 以 my.chooseImage 的 path 替换 raw；
 * 状态枚举 LhUploadFileStatus 原样复用（无 File 依赖）。
 */
import type { LhUploadFileStatus } from '@lh-ui/share/lib/core/upload/types'

export type { LhUploadFileStatus }

export type { LhAlipayUploadFile, LhUploadChosenFile, LhUploadProps } from './logic'
