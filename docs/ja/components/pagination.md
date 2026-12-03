# Pagination ページネーション

データ量が多すぎる場合は、ページネーションでデータを分割します。ページ番号区間（省略記号を含む）とクランプはすべて share core の純関数で処理され、ページあたり件数の切り替えは支付宝ネイティブの `<picker mode="selector">` で実現します。

> 受控 / 非受控の双方向モード：外層から `current` を渡すと受控となり内部値と同期し、渡さない場合は内部値が描画を駆動します。
> ページジャンプ入力は「編集中のドラフト + フォーカス外れ / 確認で一括送信」方式で、空文字 / 不正な数字ではジャンプしません。
> 前後ページ送り / ページ番号ボタンは view の自前描画によるタップで、境界の無効化はタップインターセプトで表現します。

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">全 120 件</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## 全機能

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // page-size は外層で受控的に書き戻すことを推奨
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| total | データ総数 | number | `0` |
| page-size | ページあたりの件数 | number | `10` |
| current | 現在のページ（1 から；未指定時は非受控） | number | — |
| page-sizes | ページあたり件数の選択肢 | array | `[10, 20, 30, 40]` |
| show-total | 総件数を表示するか | boolean | `false` |
| show-size-changer | ページあたり件数の切り替え（picker）を表示するか | boolean | `false` |
| show-jumper | ページジャンプ入力を表示するか | boolean | `false` |
| simple | コンパクトモード | boolean | `false` |
| disabled | 無効化するか | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 現在のページの変化（v-model 経路） | `{ value }` |
| onChange | 現在のページの変化 | `{ current }` |
| onSizeChange | ページあたり件数の変化 | `{ size }` |
