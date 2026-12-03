# PullRefresh プルリフレッシュ

プルリフレッシュ：ジェスチャー状態機は pulling → loosing → loading → success で、状態機と文案の派生はすべて `@lh-ui/share/lib/core/pull-refresh/logic` の純粋ロジックを消費します。

> **プラットフォーム差異（登録済み）**：本端の scroll-view には **refresher 能力がなく**、コンポーネントは「受控リフレッシュコンテナ」にダウングレードします——使用側がページレベルの `onPullDownRefresh` で `model-value=true` を設定すると、コンポーネントが loading ヘッダーを描画します。データの取得が終わったら `false` を設定し、success の短い表示（500ms）を経てリセットされます。uniapp/wxapp は scroll-view の refresher イベントにマッピングします（各端のドキュメントを参照）。web 三端は touch ジスチャーです。

## 基本的な使い方（ページレベル駆動）

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">項目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** ページレベルのプルリフレッシュ：トリガー後に refreshing=true を設定 */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // 取得完了で false に設定、成功表示後に自動リセット
      })
    }, 800)
  },
})
```

ページ側で下拉刷新を有効にする必要があります（`miniapp/mini.project.json` またはページの `style` で設定、支付宝開発者ツールの「下拉刷新」プレビュー）。ページの `onPullDownRefresh` が本端で唯一の実際のトリガー源です（ページレベル用法として登録済み）。

## カスタムヘッダー

`head` 名前付きスロットがデフォルトの文案表示を差し替えます：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>読み込み中…</text></view>
  <view>コンテンツ</view>
</lh-pull-refresh>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | リフレッシュ中（受控：ページの onPullDownRefresh / 業務側で true を設定） | `boolean` | `false` |
| head-height | ヘッダーの高さ / スナップ高さ px | `number` | `50` |
| pulling-text | プル中の案内（未指定時は言語パック pullRefresh.pulling に従う） | `string` | `''` |
| loosing-text | 離す際の案内（未指定時は言語パック pullRefresh.loosing に従う；本端では静的描画のみ） | `string` | `''` |
| loading-text | リフレッシュ中の案内（未指定時は言語パック pullRefresh.loading に従う） | `string` | `''` |
| success-text | 成功の案内（未指定時は言語パック pullRefresh.success に従う） | `string` | `''` |
| disabled | 無効化（ヘッダーは描画されない） | `boolean` | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ページコンテンツ |
| head | カスタムヘッダー（loading / success 状態で描画） |

## アクセシビリティ

ルートノードの `aria-busy` がリフレッシュ中であることを反映します。
