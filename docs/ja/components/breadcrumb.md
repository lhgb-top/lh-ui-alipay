# Breadcrumb パンくずリスト

現在のページのパスを表示し、任意の前のページに素早く戻れるようにします。
項目データは `items` prop で渡します（データ駆動、スロットの子コンポーネントを
代替）。

> リンクジャンプはイベント駆動です：`to` を持つ最終項でない項目をタップすると
> `item-click { index, item, to }` を発火し、利用者が `my.navigateTo` を
> 実行します（コンポーネントはナビゲーション API に耦合しません）。
> 省略記号をタップするとすべて展開します（内部状態 expanded、展開後に
> maxItems は無効になります）。

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">ホーム</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">イベント管理</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">イベント詳細</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'ホーム', to: '/pages/index/index' },
      { label: 'イベント管理', to: '/pages/index/index' },
      { label: 'イベント詳細' },
    ],
  },
  onItemClick(e) {
    // to を持つ最終項でない項目のみ応答（最終項は現在位置）
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## 折りたたみ

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

折りたたみルール：先頭項 + 省略記号 + 末尾の `maxItems - 1` 項。
2 未満の場合は折りたたみません。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | パンくず項目データ（label / to） | array | `[]` |
| separator | 区切り記号の文字 | string | `/` |
| max-items | 最大表示項目数（2 未満は折りたたまない） | number | `0` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onItemClick | to を持つ最終項でない項目をタップ | `{ index, item, to }` |
