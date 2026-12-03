# Menu ナビゲーションメニュー

垂直 / 水平のナビゲーションメニュー（TDesign Menu と同種）。

> 端末側の適応（ヘッダーコメントに登録済み）：データ駆動の `items`
> （label / key / disabled / children が、スロットの子コンポーネントを
> 置き換えます）；hover なし——垂直インラインモードは**アコーディオン式の
> 展開**（share の `toggleMenuOpen` たる真源が駆動、unique-opened で単一
> 展開）、水平 / 折りたたみモードは浮層を再利用します
> （`.lh-sub-menu__popper` + インライン fixed の層外インターセプト層、
> 方位は CSS の事前定義による近似位置決め）；ツリー全体をフラットな行
> ビューに展開し（AXML には再帰テンプレートがない）、インデントは行レベルの
> インライン `padding-left` で補償します；キーボードナビゲーションは実装
> しません（ミニプログラムにキーボードイベントはありません）。share の
> `moveMenuFocus`（DOM tabIndex のラッパー、@deprecated 扱い）は持ち込みません。

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">ワークベンチ ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">概覧</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">分析</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">システム設定</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">終了</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'ワークベンチ', children: [{ key: '1-1', label: '概覧' }] },
      { key: '2', label: 'システム設定' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | メニュー項目（key / label / disabled / children） | array | `[]` |
| mode | モード（vertical / horizontal） | string | `vertical` |
| collapse | 折りたたみ（vertical のみ、細いバー + 浮層のサブメニュー） | boolean | `false` |
| active | 現在アクティブな key（制御済み） | string / number | — |
| open-keys | 展開済みのサブメニュー keys（制御済み；未指定時は自前で管理） | array | — |
| unique-opened | サブメニューを排他的に展開 | boolean | `false` |
| z-index | 浮層の重なり順（未設定時はグローバル設定を使用） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onSelect | メニュー項目のタップ | `{ key, item, path }` |
| onOpenChange | サブメニューの展開 / 折りたたみ | `{ openKeys, key, opened }` |
