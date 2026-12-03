# RootPortal ポータル

オーバーレイ承载の基盤：オーバーレイの内容をビューポートの重ね順に固定し、オーバーレイが親の z-index で覆われてしまう問題を解決します（uniapp / wxapp の lh-root-portal と整合）。

> 端末側適応：支付宝小程序には**ネイティブの root-portal タグがありません**（wxapp は基盤ライブラリ ≥ 2.25.2 でネイティブ `<root-portal>` によりページツリーから切り離されます）。本端では常に**ページ内 fixed view のフォールバック形態**となり、ページノードツリーから切り離されず、重ね順は z-index モジュールが割り当てます（2000 から昇順、z-index prop 未指定時に自動割り当て）。親の overflow で切り取られるシナリオは端末側では解決できず、使用側が祖先チェーンに overflow の切り取りがないことを保証する必要があります。コンテナは固定で pointer-events: none によりタップをページに貫通させ、各オーバーレイは自身のノードで pointer-events: auto を回復します。コンテナのスタイルはすべて logic 層のインライン style で実現し（share に root-portal のスタイル源がなく、構造的要素に自前のクラスを持たせない）、本コンポーネントには acss の成果物はありません。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: var(--lh-bg-color-page, #F5F0EB); border-radius: 8px;">
    <div style="padding: 12px;">ホストコンテンツ</div>
    <div style="position: absolute; right: 12px; bottom: 12px; background: #2B4C7C; color: #FFF8F0; padding: 8px 16px; border-radius: 6px;">承载されたフローティング要素</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-root-portal>
  <view style="position: absolute; left: 24px; bottom: 24px; pointer-events: auto;">
    フローティングコンテンツ
  </view>
</lh-root-portal>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| z-index | 重ね順（0 / 未指定時は overlay モジュールが 2000 から昇順に割り当て） | number | `0` |
