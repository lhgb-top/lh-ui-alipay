# BackTop 上に戻る

スクロール距離が閾値を超えると表示される、一番上に戻るボタンです
（TDesign の同種コンポーネント）。

> 端末側への適応（ヘッダコメントに登録済み）：share の `resolveScrollTarget` /
> `getScrollTop` / `backToTop` / `supportsScrollEnd`（document.querySelector /
> window.scrollTo / matchMedia への直接接続）は丸ごと削除して参照しません
> （spec のリバースアサーション）。表示は `scroll-top` prop（ページの
> onPageScroll で書き戻し）で駆動します。ページレベルの先頭への復帰は
> `my.pageScrollTo({ scrollTop: 0, duration })` で行い、コンポーネント内
> （scroll-view モード）では内蔵の scroll-view が slot を引き受け、
> scroll-top に 0 を setData します。fade トランジションクラス（Vue transition
> のセマンティクス）は端末側では導入せず、表示・非表示は `a:if` で行います。

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">トップ</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visibility-height | 表示閾値（px） | number | `200` |
| duration | 先頭に戻る所要時間（ms） | number | `300` |
| target | 対象セレクタ（scroll-view モードの登録用） | string | `page` |
| scroll-top | スクロール位置の書き戻し（ページの onPageScroll） | number | `0` |
| height | トリガーの高さ（数値は px 補完） | number / string | — |
| right | 右からのオフセット | number | `20` |
| bottom | 下からのオフセット | number | `20` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | ボタンをタップ（先頭に戻す動作は利用者が実行するか、コンポーネント内の scroll-view モードで自動実行） | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガーのコンテンツ（省略時は内蔵ボタンを描画） |
