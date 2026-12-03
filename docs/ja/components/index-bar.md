# IndexBar インデックスバー

アドレス帳式のインデックスバー：右側の字母インデックス + グループアンカーの位置決め。
scroll-spy のアクティブ換算（`resolveActiveIndex`）とタッチ換算（`hitIndexBar`）は
すべて `@lh-ui/share/lib/core/index-bar/logic` の純ロジックを消費します。本端の
スクロール载体はコンポーネント自描きの scroll-view です（`scroll-into-view` による
アンカー位置決め + `onScroll` 駆動の scroll-spy；アンカー計測は createSelectorQuery
のコンポーネントスコープを経由します）。

> **プラットフォーム差異（登録）**：本端のイベントはキャメルケース
> （onScroll / onSelect / onTap）、アンカー位置決めは scroll-into-view に統一、
> アンカー計測は createSelectorQuery（コンポーネントスコープ）経由；
> web 三端は DOM scrollTo；wxapp はそれぞれのドキュメントを参照してください。

## 基本的な使い方

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## ハイライト色のカスタマイズ

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>甲一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>乙一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>丙一</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index-list | インデックス項目配列（未指定時はデフォルトで A-Z 26 項；空配列の場合はサイドバーを描画しない） | `string[] \| null` | A-Z |
| sticky | アンカーグループヘッダーの吸着（登録：本端は CSS 的な口径を維持） | `boolean` | `true` |
| sticky-offset-top | 吸着オフセット px（ナビゲーションバーのスペース確保用） | `number` | `0` |
| highlight-color | アクティブインデックスのハイライト色（未指定時は indexBar.highlightColor トークンを取得） | `string` | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| select | サイドバーのインデックス項目をタップ / タッチ | `{ index: string }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | グループのコンテンツ（lh-index-bar-group / lh-index-bar-item のペア） |
| item | インデックス項目のカスタム描画（`index` を受け取る） |

## LhIndexBarGroup Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index | グループのインデックスキー（indexList の項目と揃える、必須） | `string` | — |

## LhIndexBarItem Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| disabled | 無効化（コントラストを下げる） | `boolean` | `false` |

## アクセシビリティ

ルートノードは `aria-role="navigation"` + `aria-label="索引栏"` です。
