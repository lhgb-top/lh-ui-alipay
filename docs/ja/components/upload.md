# Upload アップロード

画像の選択とアップロードです（Ant Design Mini ImageUpload / Vant Upload と同種）。

> 端末側の適応（先頭コメントに登録済み）：ファイルモデルは
> `LhAlipayUploadFile { uid, name, size, path, status, percent, url?, error? }` です
> （`path` は `my.chooseImage` のローカル一時パスで、ブラウザの File.raw を代替）。
> 画像の選択は `my.chooseImage` を経由します（`count` / `size-type` /
> `source-type` をそのまま渡し、count は max-count の残り枠にクランプ、
> 枠が一杯だと `exceed` を発火）。`accept` はネイティブのパラメーターに
> マッピングされず（この API に accept はない）、端末内の `isFileRejected`
> 検証のみに使われます。MIME は拡張子から推導されます（`guessFileMime`）。
> accept→サイズ→path の三段階を検証して並行で重複を除外し、拒否の詳細は
> `reject` イベントとともにスローされます。**アップロードは
> プレースホルダーです**：選択と同時に `ready` としてリストに追加され、
> `change` イベントがファイルリストを運びます。実際のアップロードは
> 使用側が実装します（`selectComponent().patchFile(uid, patch)` で
> ステータスを書き戻し可能）。プレビューは `my.previewImage` を経由します。
> ドラッグアップロード / 画像の切り抜きはサポートされません
> （`dragOver` は常に false だがクラス名の契約は保持）。
>
> share のブラウザ File API 関数（`createUploadFile(file: File)` /
> `exceedsMaxSize(file: File)`）は構造ブリッジで再利用され
> （`{ size }` / `{name, type}` を引数に）、判定は引き続き share の
> 真源で行われ、副本はありません。

<div class="sim-frame">
  <div class="lh-upload" style="display: flex; gap: 8px; flex-wrap: wrap;">
    <div class="lh-upload__file" style="width: 72px; height: 72px; border-radius: 4px; background: #f3efe8; position: relative;">
      <span class="lh-upload__file-remove" style="position: absolute; top: 2px; right: 2px; font-size: 11px;">×</span>
    </div>
    <div style="width: 72px; height: 72px; border: 1px dashed #ccc; border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 20px; color: #999;">+</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-upload
  file-list="{{fileList}}"
  max-count="{{3}}"
  accept="image/*"
  trigger-text="画像を選択"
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

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| file-list | 制御されたファイルリスト（渡すと制御、未指定時はコンポーネントが自保持） | array | — |
| accept | 受け入れる型（例: `image/*`。端末内の検証に使用し、API には渡さない） | string / string[] | — |
| max-size | 一ファイルあたりのサイズ上限（バイト、デフォルトは share の定数 5MB。有限数でない場合は無制限とみなす） | number | share 定数 |
| max-count | 最大数（0 は無制限） | number | `0` |
| disabled | 無効化 | boolean | `false` |
| deletable | 削除ボタンを表示 | boolean | `true` |
| count | 毎回の my.chooseImage の枚数 | number | `5` |
| size-type | 画像選択のサイズタイプ（そのまま渡す） | array | `['original', 'compressed']` |
| source-type | 画像の選択元（そのまま渡す） | array | `['camera', 'album']` |
| preview | ファイルのタップでプレビュー（my.previewImage） | boolean | `true` |
| hint | ヒントテキスト | string | `''` |
| trigger-text | トリガーのテキスト（未指定時は言語パック『选择文件』） | string | `''` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガーの追加コンテンツ（trigger-text と並列） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | ファイルリストの変化 | `{ fileList }` |
| onExceed | 最大数を超過 | `{ limit, count, fileList }` |
| onReject | ファイルが拒否された（型 / サイズ / 重複） | `{ type, size, duplicate }` |
| onRemove | ファイルの削除 | `{ file, fileList }` |
| onPreview | プレビュー | `{ file, urls, current }` |
| onError | chooseImage の呼び出し失敗 | `{ error }` |
