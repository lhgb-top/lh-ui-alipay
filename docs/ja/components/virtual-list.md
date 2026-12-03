# VirtualList 仮想リスト

大規模データを固定高さで扱う仮想リスト：可視区間 + オーバースキャン行数の項目のみを
描画します。scrollTop は scroll-view の onScroll イベントの detail から取得し、
share の共有コア computeRange に渡します（端末側に DOM の scroll 監視はありません）。

> 固定高モード（デフォルト）：`item-height` が唯一の項目の高さのソースです。
> 動的高さモード（`estimated-item-height > 0` で有効）：初回画面は推定高さで
> 描画し、項目の高さは SelectorQuery で非同期に計測して書き戻します
> （share buildVirtualItems / patchMeasuredSize / findVirtualRange）。
> items はデータ駆動の配列です（label フィールドがテキストを描画）。
> 端末側に vue のスコープ付きスロット / #default の描画関数はありません。
> 項目の内容をカスタマイズするには `item-tap` を監視して処理するか、
> lh-virtual-list のクラス名でスタイルを上書きします
> （addGlobalClass を有効化）。配置方式：scroll-view の固定高コンテナ内に
> phantom のプレースホルダー（総高を確保してスクロールバーを生成）を置き、
> window は translateY で移動し、項目は絶対配置
> （top = 相対オフセット）とします。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">リスト項目 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">リスト項目 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">リスト項目 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">リスト項目 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `リスト項目 ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## 動的高さ

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

項目の高さが一様でない場合は `estimated-item-height`（>0）を渡して動的高さ
モードに入ります：初回画面は推定高さで描画し、その後 SelectorQuery が
実際の項目の高さを計測して書き戻します。`item-height` は同モードで
計測されていない項目のフォールバックになります。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | データ項目（label がテキストを描画、key は未指定時 index にフォールバック） | array | `[]` |
| item-height | 一項目の高さ px（固定高モードで唯一の高さのソース、動的モードではフォールバック） | number | `40` |
| estimated-item-height | 推定項目高 px（>0 で動的高さモードを有効化、初回画面は推定で描画後に計測して書き戻し） | number | `0` |
| height | ビューポートの高さ（数値は px、または 'NNpx' 文字列） | string / number | `300` |
| overscan | オーバースキャン行数 | number | `2` |
| key-field | key のフィールド名 | string | `key` |
| label-field | label のフィールド名 | string | `label` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onScroll | スクロール | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | リスト項目のタップ | `{ index, item }` |
