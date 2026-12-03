# Upload 上傳

圖片選擇與上傳（Ant Design Mini ImageUpload / Vant Upload 同類）。

> 端上適配（頭註解已登記）：檔案模型 `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }`（`path` 為 `my.chooseImage` 本地臨時路徑，替代瀏覽器 File.raw）；選圖走 `my.chooseImage`（`count` / `size-type` / `source-type` 透傳，count 鉗到 max-count 剩餘配額，滿額發 `exceed`）；`accept` 不對應原生參數（該 API 無 accept），僅端內 `isFileRejected` 驗證，MIME 由後綴推導（`guessFileMime`）；三道驗證 accept→大小→path 並行去重，拒絕明細隨 `reject` 事件拋出。**上傳為佔位**：選中即 `ready` 入列 + `change` 事件攜帶檔案列表，真實上傳由使用方實作（可經 `selectComponent().patchFile(uid, patch)` 回寫狀態）。預覽走 `my.previewImage`；拖曳上傳 / 圖片裁剪不支援（`dragOver` 恆 false 但類別名契約保留）。
>
> share 的瀏覽器 File API 函式（`createUploadFile(file: File)` / `exceedsMaxSize(file: File)`）以結構橋接復用（`{ size }` / `{name, type}` 入參），判定仍是 share 真源、零副本。

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| file-list | 受控檔案列表（傳入即受控；未傳元件自持） | array | — |
| accept | 接受型別（如 `image/*`；端內驗證用，不透傳 API） | string / string[] | — |
| max-size | 單檔案大小上限（位元組，預設 share 常數 5MB；非有限數視為無限制） | number | share 常數 |
| max-count | 最大數量（0 不限） | number | `0` |
| disabled | 停用 | boolean | `false` |
| deletable | 顯示刪除按鈕 | boolean | `true` |
| count | 每次 my.chooseImage 張數 | number | `5` |
| size-type | 選圖尺寸型別（透傳） | array | `['original', 'compressed']` |
| source-type | 選圖來源（透傳） | array | `['camera', 'album']` |
| preview | 點檔案預覽（my.previewImage） | boolean | `true` |
| hint | 提示文案 | string | `''` |
| trigger-text | 觸發器文案（缺省取語言包『選擇檔案』） | string | `''` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 觸發器附加內容（與 trigger-text 並列） |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| onChange | 檔案列表變化 | `{ fileList }` |
| onExceed | 超出最大數量 | `{ limit, count, fileList }` |
| onReject | 檔案被拒絕（型別/大小/重複） | `{ type, size, duplicate }` |
| onRemove | 檔案刪除 | `{ file, fileList }` |
| onPreview | 預覽 | `{ file, urls, current }` |
| onError | chooseImage 呼叫失敗 | `{ error }` |
