# Upload

Image selection and upload (similar to Ant Design Mini ImageUpload / Vant Upload).

> On-device adaptation (registered in the header comment): the file model is `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }` (`path` is the local temporary path from `my.chooseImage`, replacing the browser File.raw); image selection goes through `my.chooseImage` (`count` / `size-type` / `source-type` are passed through, count is clamped to the remaining max-count quota, and exceeding it emits `exceed`); `accept` is not mapped to a native parameter (that API has no accept) — it is only used for the in-component `isFileRejected` check, with the MIME type derived from the extension (`guessFileMime`); three checks accept → size → path concurrent deduplication run in order, and the rejection details are thrown out with the `reject` event. **Uploading is a placeholder**: once selected, a file enters the list as `ready` + a `change` event carrying the file list is emitted; the actual upload is implemented by the consumer (status can be written back via `selectComponent().patchFile(uid, patch)`). Preview goes through `my.previewImage`; drag-to-upload / image cropping are not supported (`dragOver` is always false but the class contract is kept).
>
> share's browser File API functions (`createUploadFile(file: File)` / `exceedsMaxSize(file: File)`) are reused via structural bridging (`{ size }` / `{name, type}` inputs); the judgments remain the share source of truth, with zero copies.

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">Not a real-device render · refer to the DevTools preview for the real effect</p>

## Basic usage

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="Select images"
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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| file-list | Controlled file list (passing it makes it controlled; without it the component holds its own) | array | — |
| accept | Accepted types (e.g. `image/*`; used for the in-component check, not passed through to the API) | string / string[] | — |
| max-size | Single file size cap (bytes; defaults to the share constant of 5MB; a non-finite number is treated as unlimited) | number | share constant |
| max-count | Max count (0 means unlimited) | number | `0` |
| disabled | Disabled | boolean | `false` |
| deletable | Show the delete button | boolean | `true` |
| count | Number of images per my.chooseImage call | number | `5` |
| size-type | Image size type (passed through) | array | `['original', 'compressed']` |
| source-type | Image source (passed through) | array | `['camera', 'album']` |
| preview | Tap a file to preview (my.previewImage) | boolean | `true` |
| hint | Hint text | string | `''` |
| trigger-text | Trigger text (falls back to the language pack 『选择文件』 when absent) | string | `''` |

## Slots

| Slot | Description |
| --- | --- |
| default | Additional trigger content (alongside trigger-text) |

## Events

| Event | Description | Callback |
| --- | --- | --- |
| onChange | File list change | `{ fileList }` |
| onExceed | Exceeded the max count | `{ limit, count, fileList }` |
| onReject | A file was rejected (type / size / duplicate) | `{ type, size, duplicate }` |
| onRemove | File removed | `{ file, fileList }` |
| onPreview | Preview | `{ file, urls, current }` |
| onError | chooseImage call failed | `{ error }` |
