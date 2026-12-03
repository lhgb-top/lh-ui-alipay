# Upload 上传

图片选择与上传（Ant Design Mini ImageUpload / Vant Upload 同类）。

> 端上适配（头注释已登记）：文件模型 `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }`（`path` 为 `my.chooseImage` 本地临时路径，替代浏览器 File.raw）；选图走 `my.chooseImage`（`count` / `size-type` / `source-type` 透传，count 钳到 max-count 剩余配额，满额发 `exceed`）；`accept` 不映射原生参数（该 API 无 accept），仅端内 `isFileRejected` 校验，MIME 由后缀推导（`guessFileMime`）；三道校验 accept→大小→path 并发去重，拒绝明细随 `reject` 事件抛出。**上传为占位**：选中即 `ready` 入列 + `change` 事件携带文件列表，真实上传由使用方实现（可经 `selectComponent().patchFile(uid, patch)` 回写状态）。预览走 `my.previewImage`；拖拽上传 / 图片裁剪不支持（`dragOver` 恒 false 但类名契约保留）。
>
> share 的浏览器 File API 函数（`createUploadFile(file: File)` / `exceedsMaxSize(file: File)`）以结构桥接复用（`{ size }` / `{name, type}` 入参），判定仍是 share 真源、零副本。

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="选择图片"
  onChange="onChange"
  onExceed="onExceed"
  onReject="onReject"
></lh-upload>
```

```ts
Page({
  data: { fileList: [] },
  onChange(e) { this.setData({ fileList: e.detail.fileList }) },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| file-list | 受控文件列表（传入即受控；未传组件自持） | array | — |
| accept | 接受类型（如 `image/*`；端内校验用，不透传 API） | string / string[] | — |
| max-size | 单文件大小上限（字节，默认 share 常量 5MB；非有限数视为无限制） | number | share 常量 |
| max-count | 最大数量（0 不限） | number | `0` |
| disabled | 禁用 | boolean | `false` |
| deletable | 显示删除按钮 | boolean | `true` |
| count | 每次 my.chooseImage 张数 | number | `5` |
| size-type | 选图尺寸类型（透传） | array | `['original', 'compressed']` |
| source-type | 选图来源（透传） | array | `['camera', 'album']` |
| preview | 点文件预览（my.previewImage） | boolean | `true` |
| hint | 提示文案 | string | `''` |
| trigger-text | 触发器文案（缺省取语言包『选择文件』） | string | `''` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器附加内容（与 trigger-text 并列） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| onChange | 文件列表变化 | `{ fileList }` |
| onExceed | 超出最大数量 | `{ limit, count, fileList }` |
| onReject | 文件被拒绝（类型/大小/重复） | `{ type, size, duplicate }` |
| onRemove | 文件删除 | `{ file, fileList }` |
| onPreview | 预览 | `{ file, urls, current }` |
| onError | chooseImage 调用失败 | `{ error }` |
