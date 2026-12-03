# Tabbar タブバー

アプリレベルの下部ナビゲーションです。アクティブ項目のインデックス（制御可能な `model-value`）、アイコン + テキスト、バッジ（数字のオーバーフローで 99+ / ドット）をサポートします。高さ 50px、`fixed` で下部に固定（z-index 1050。navbar より高く、floating-panel とポップアップのスタックより低い）。安全領域の余白はデフォルトで有効です。アクティブ値のクランプ、バッジのフォーマット、クラス名とアクセシビリティラベルは share core の純粋関数が処理します。ルーターとは統合しません（ファミリーの先行例に従い、イベントを発火するだけです。ナビゲーションの書き方は以下の例を参照してください）。

> **プラットフォームの違い（登録済み）**：`update:modelValue` のようなコロンを含むイベント名は、AXML で `on` + キャメルケースの形式でバインドできません（本リポジトリの既存の登録）。コンポーネント層は引き続き `triggerEvent('update:modelValue')` で六端末のイベント名の契約を保証しつつ、AXML でバインド可能な同等の書き戻し経路として `select`（`detail: { index }`）も発火します——**本端末の使用側では `onSelect` をバインドして `model-value` を書き戻すことを推奨します**。
> アイコンは iconfont のセマンティッククラスを使用し、アクティブ状態のアイコンは `activeIcon` を優先します（フォールバックは `icon`）。

## 基本的な使い方

制御可能な使い方：`model-value` にアクティブインデックスをバインドし、`onSelect` で書き戻します：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'ホーム', icon: 'home', activeIcon: 'home-fill' },
      { text: '注文', icon: 'order', badge: 5 },
      { text: 'メッセージ', icon: 'message', dot: true },
      { text: 'マイページ', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## バッジとドット

- `badge` が数値の場合：`>99` は `99+`、`1-99` は数値、`0` / 負の値はレンダリングされません；
- `badge` と `dot` を同時に指定した場合は `badge` が優先されます；`badge: true` はドットと同等です。

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: '注文', icon: 'order', badge: 120 },   // 99+ と表示
  { text: 'メッセージ', icon: 'message', dot: true },  // ドット
  { text: 'お知らせ', icon: 'star', badge: true },   // ドット（badge が優先）
]
```

## 無効化された項目

`disabled` はグレーアウトし、タップしてもイベントを発火しません：

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: 'ホーム', icon: 'home' }, { text: 'キャンペーン', icon: 'gift', disabled: true }]
```

## 固定しない場合と安全領域

`fixed` / `placeholder` / `safe-area-inset-bottom` はいずれもデフォルトで `true` です。
ページフローの中に組み込む場合は三つとも無効にします：

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## ルーター連携（参考）

tabbar はルーターを内蔵していません。一般的な使い方：`onSelect` の中でインデックスに基づいて対象ページに遷移し、ページの `onShow` で `model-value` を書き戻してアクティブ状態を同期します。

## アクセシビリティ

ルートノードは `aria-role="tablist"`、項目は `aria-role="tab"` + `aria-selected` で、アクセシブル名は「{text}、第 {n} 項」となります（アクティブ項目には「現在」を追加。share `getTabbarItemAria` が真源です）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | アクティブ項目のインデックス（制御可能；範囲外はクランプ、未指定時は 0 に収束） | `number` | `undefined` |
| items | タブ項目のリスト | `LhTabbarItem[]` | `[]` |
| fixed | 下部に固定 | `boolean` | `true` |
| placeholder | fixed 時に崩れを防ぐプレースホルダー | `boolean` | `true` |
| safe-area-inset-bottom | 下部の安全領域の余白 | `boolean` | `true` |

### LhTabbarItem

| フィールド | 説明 | 型 |
| --- | --- | --- |
| text | タブのテキスト | `string` |
| icon | アイコン名 | `string` |
| activeIcon | アクティブ状態のアイコン名（未指定時は icon を使用） | `string` |
| dot | ドットによる通知（badge と相互排他） | `boolean` |
| badge | 数値バッジ（>99 は 99+ と表示；`true` はドットと同等） | `number \| true` |
| disabled | この項目を無効化 | `boolean` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:modelValue | 制御可能な書き戻し（AXML ではバインド不可。違いとして登録済み） | `{ index: number }` |
| select | 項目の切り替え（バインドを推奨する書き戻し経路） | `{ index: number }` |
