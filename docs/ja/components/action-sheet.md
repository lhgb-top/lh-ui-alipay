# ActionSheet アクションシート

下部に表示される丸角カード型のアクションメニュー：リスト型 `items`（隣接する同
group でグループ化、disabled、カスタム色 / 危険色）、上部タイトル、下部キャンセル
ボタン。表示・非表示は制御可能な `model-value` で行います（dialog と同じ口径）。
マスクはインライン fixed 層です（share のスタイルはパネル本体のみを描画し、
マスクは各端の overlay 体系に属します）。出入りのアニメーションは `--visible`
モディファイア（transform translateY）で担います。グループ化、disabled、マスク
クリックによるクローズ判定とクラス名は share core の純関数で処理されます。

> **プラットフォーム差異（登録済み）**：`update:modelValue` のようにコロンを
> 含むイベント名は AXML で `on` + キャメルケース形式でバインドできません
> （本リポジトリの既存登録）。コンポーネント側は引き続き
> `triggerEvent('update:modelValue')` を発火し、六端間のイベント名契約を
> 保ちます。**本端の利用者には、`onSelect` / `onCancel` をバインドした上で
> 制御可能な `model-value` を書き戻すことを推奨します**（例は下記）。
> マスククリックによるクローズは `update:modelValue` のみを経由します。
> 必要に応じて `close-on-click-mask` を閉し、キャンセルボタンによる
> 制御可能なクローズに切り替えられます。
> `cancel-text` は三状態です：未指定 = キャンセルボタンを描画（テキストは
> locales のフォールバック）、空文字列 = 非表示。

## 基本的な使い方

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">パネルを開く</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '撮影', group: 'capture' },
      { name: 'アルバムから選択', group: 'capture' },
      { name: '削除', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `${e.detail.name} を選択しました` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## タイトルと補足説明

```ts
items: [
  { name: 'ローカルに保存', subname: '画像をアルバムにダウンロード' },
]
```

```xml
<lh-action-sheet title="操作を選択" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## グループ化

隣接する同じ `group` の項目を一つのグループにまとめます（グループ間の区切り線は
スタイルが担います）。`group` を指定しない隣接項目は同一のデフォルトグループに
まとめられます。

## 無効化とカスタム色

`disabled` を指定するとグレーアウトしてタップ不可になります。
`color: 'danger'` は危険色、その他の空でない色値はインライン色として
適用されます：

```ts
items: [
  { name: '履歴を消去', color: 'danger' },
  { name: '画像として書き出す', color: '#2B4C7C' },
  { name: '近日公開', disabled: true },
]
```

## キャンセルボタン

`cancel-text` を未指定にするとキャンセルボタンを描画します（テキストは
locales 経由で、言語パックで変更可能です）。空文字列を渡すと非表示に
なります：

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## マスクとセーフエリア

`close-on-click-mask` はデフォルトで `true` です（マスクをタップすると
`update:modelValue` 経由で閉じます）。`safe-area-inset-bottom` はデフォルトで
`true` です。スクロール貫通は `catchTouchMove` で拦截します。

## アクセシビリティ

ルートノードに `aria-role="dialog"` + `aria-label` を設定します（タイトルを
優先し、なければ share のフォールバック識別子を使用します）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 表示・非表示（制御可能） | `boolean` | `false` |
| items | アクション項目リスト | `LhActionSheetItem[]` | `[]` |
| title | 上部タイトル | `string` | `''` |
| cancel-text | キャンセルボタンのテキスト（空文字列で非表示） | `string` | `undefined` |
| close-on-click-mask | マスクタップで閉じる | `boolean` | `true` |
| safe-area-inset-bottom | 下部セーフエリアの余白 | `boolean` | `true` |

### LhActionSheetItem

| フィールド | 説明 | 型 |
| --- | --- | --- |
| name | 表示名 | `string` |
| subname | 補足説明（二行目のグレー文字） | `string` |
| disabled | この項目を無効化（グレーアウトしてタップ不可） | `boolean` |
| color | 文字色（`'danger'` は危険色、その他の値はインライン色） | `string` |
| group | グループ化キー（隣接する同キーでグループ化） | `string` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:modelValue | 制御可能な書き戻し（AXML ではバインド不可、登録済み差異） | `{ visible: boolean }` |
| select | 有効な項目をタップ（推奨バインド：非表示に書き戻し + 業務処理） | `{ index: number, name: string }` |
| cancel | キャンセルボタンをタップ | なし |
