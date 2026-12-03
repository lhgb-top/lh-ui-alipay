# FloatingPanel フローティングパネル

フローティングパネル：fixed で底部に吸着するパネルです。ヘッダー（または有効時は
コンテンツ領域）の -touch ドラッグが指に追従し、指を離すと最も近いアンカーの
段位にスナップします。アンカーのジオメトリ（百分比換算 / 昇順で重複を削除 /
高さのクランプ / 最も近いアンカーへのスナップ）の真源は share core/floating-panel にあり、
ビュー層の fixed 形態と BEM クラスは share styles/floating-panel 由来です。

> **プラットフォーム差異（登録）**：`update:modelValue` はコロン + キャメルケースを
> 含むため AXML では `on` + キャメルケース形式でバインドできません（本リポジトリの
> 既存登録、lh-autocomplete / lh-color-picker のヘッダーコメントを参照）；コンポーネント層は
> 六端間のイベント名契約のため `triggerEvent('update:modelValue')` を維持しつつ、
> AXML でバインド可能な等価な書き戻し通道として `change`（`detail: { index }`）も
> 同時に発火します——**本端の使用側には `onChange` のバインドを推奨します**。
> ビューポートの高さは `my.getSystemInfoSync().windowHeight` を取ります
> （非ミニプログラム環境では 667 にフォールバック、百分比アンカーの換算基準にのみ影響）。
> `anchors` に空配列（デフォルト）を渡すと share のデフォルトアンカー
> `[60, '40%']` にフォールバックします。

## 基本的な使い方

制御された使い方：`model-value` に現在の段位のインデックスをバインドし、`onChange` で書き戻します：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>パネルのコンテンツ（default スロット）</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // 空配列 = 未指定 → デフォルトアンカー [60, '40%'] にフォールバック
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## カスタムアンカー

アンカーは数値 px または `'百分比'` 文字列（ビューポートの高さで換算）で、
内部で自動的に昇順ソートして重複を削除します：

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## ドラッグと高さのイベント

- `heightChange`（`detail: { height }`）：ドラッグ中の指の追従と、指を離した後の
  スナップによる高さの変化；
- `change`（`detail: { index }`）：指を離してスナップした後の段位の変化；
- `update:modelValue`：`change` と同時に発火される制御された書き戻し（AXML では
  バインド不可、上記のプラットフォーム差異の登録を参照）。

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## ヘッダースロット

`header` スロットはデフォルトで把手バー（`__handle`）をレンダリングしますが、カスタマイズできます：

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">ドラッグ</view>
  <view>パネルのコンテンツ</view>
</lh-floating-panel>
```

## コンテンツ領域のドラッグとセーフエリア

`content-draggable=false` の場合はヘッダーのみドラッグ可能です
（コンテンツ領域はネイティブのスクロールを維持します）；
`safe-area-inset-bottom=false` で底部のセーフエリアの余白を無効にします：

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## 無効化

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## アクセシビリティ

ルートノードは `aria-role="region"` + `aria-label` です；アクセシブル名は share
`getFloatingPanelAria` のフォールバックセマンティクス（「フローティングパネル 第 i / N 段」）に従います。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| anchors | 吸着する高さの配列（数値 px または `'百分比'`；空配列は `[60, '40%']` にフォールバック） | `(number \| string)[]` | `[]` |
| model-value | 現在の吸着段位のインデックス（制御） | `number` | `0` |
| content-draggable | コンテンツ領域がドラッグ可能（false の場合はヘッダーのみドラッグ） | `boolean` | `true` |
| safe-area-inset-bottom | 底部のセーフエリアの余白 | `boolean` | `true` |
| disabled | ドラッグを無効化 | `boolean` | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:modelValue | 制御された書き戻し（AXML ではバインド不可、差異として登録；change と同時に発火） | `{ index: number }` |
| change | 指を離してスナップした後の段位の変化（バインドを推奨） | `{ index: number }` |
| heightChange | パネルの高さの変化（ドラッグ中の指の追従 + スナップ） | `{ height: number }` |

## Slots

| スロット | 説明 | デフォルトの内容 |
| --- | --- | --- |
| default | パネルのコンテンツ | なし |
| header | ヘッダーのドラッグ領域 | `__handle` 把手バー |
