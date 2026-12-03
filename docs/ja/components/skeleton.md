# Skeleton スケルトン

コンテンツのプレースホルダー：`loading` が true の場合はアバターのプレースホルダーとテキスト行（shimmer アニメーション）をレンダリングし、それ以外の場合はデフォルトスロットの実際のコンテンツをレンダリングします。

> 端末側の違い：スケルトン項目は独立した子コンポーネントではなく、行は修飾クラス + インライン幅でコンテナテンプレート内に直接レンダリングされます（カスタムコンポーネントのネスト階層を減らすため）。`#item` 名前付きスロット（行番号でカスタマイズ）は端末側でサポートされておらず、テキスト行のシーケンスを固定でレンダリングし、最終行は自動的に 60% に短縮されます。

<div class="sim-frame">
  <div class="lh-skeleton" style="display: flex; gap: 12px; padding: 12px;">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton-item--animated lh-skeleton__avatar" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
    <div class="lh-skeleton__content" style="flex: 1; display: flex; flex-direction: column; gap: 8px;">
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text lh-skeleton-item--animated" style="height: 12px; width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-skeleton></lh-skeleton>
```

## アバターと行数

```xml
<lh-skeleton avatar rows="{{4}}"></lh-skeleton>
```

`avatar` は円形のプレースホルダー（純粋な CSS 要素）をレンダリングし、`rows` がテキスト行数を制御します。最終行は自動的に短縮されます。

## スケルトン ⇄ 実際のコンテンツ

```xml
<lh-button size="small" onClick="onToggle">loading を切り替え</lh-button>

<lh-skeleton loading="{{loading}}" rows="{{2}}" avatar>
  <view>実際のコンテンツ。loading が false の時にレンダリングされます。</view>
</lh-skeleton>
```

```ts
Page({
  data: { loading: true },
  onToggle() {
    this.setData({ loading: !this.data.loading })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| loading | スケルトンを表示するか（false の場合はデフォルトスロットをレンダリング） | boolean | `true` |
| rows | テキスト行数（最終行は自動的に短縮） | number | `3` |
| avatar | アバターのプレースホルダーを表示するか | boolean | `false` |
| animated | アニメーション（shimmer）を有効にするか | boolean | `true` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | `loading` が false の時にレンダリングされる実際のコンテンツ |

## Events

コンポーネントは純粋な表示型で、出力イベントはありません。
