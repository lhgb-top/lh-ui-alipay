# Anchor アンカー

スクロールコンテナ内のナビゲーションリンクです。現在の区块をハイライトし、
タップでジャンプできます（TDesign Indexes / Anchors と同種）。

> 端末側への適応（ヘッダコメントに登録済み、実測は今後反映）：オフセットは
> `my.createSelectorQuery()`（ページスコープ）で `#id` ごとにアンカー rect と
> コンテナ rect を一括計測し → `computeAnchorOffsets` の純粋計算に渡します。
> 計測失敗時は Infinity を記録します（ヒット比較は常に偽になります）。
> `currentTop` は `scroll-top` prop から取得します（ページの onPageScroll で
> 書き戻し）。タップジャンプはページレベルの場合 `my.pageScrollTo({ selector:
> '#<id>', duration })` で行います。scroll-view 内では祖先の scroll-top を
> 書き込めないため、`select` イベント（目標の scrollTop を含む）だけを発火し、
> 利用者が書き戻します。

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">第1節</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第2節</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">第3節</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← 現在のハイライトは scroll-top とアンカーオフセットから計算されます</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '第1節' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | アンカー項目（id / title / children?；children は階層を表し、描画時にフラット化 + level インデント） | array | `[]` |
| direction | 方向（vertical / horizontal） | string | `vertical` |
| scroll-top | スクロール位置の書き戻し（ページの onPageScroll） | number | `0` |
| active-id | 現在ハイライト中のアンカー（制御可能；未指定時はオフセット計算） | string | `''` |
| container | コンテナセレクタ（scroll-view モード） | string | `''` |
| duration | ジャンプの所要時間（ms） | number | `300` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onSelect | アンカーをタップ | `{ id, index, scrollTop }`（scrollTop は目標位置、scroll-view モードでは利用者が書き戻します） |
