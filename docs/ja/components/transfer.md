# Transfer トランスファー

二つのパネル間でチェックした項目を移動します。左パネル（ソース）と右パネル
（ターゲット）の両側に検索ボックスと全選択があり、中央のボタンでチェック項目を移動します。

> 端末側の登録：二列のリストは scroll-view の縦スクロールを使用します。
> チェックボックスはネイティブの `<checkbox>` です（行全体の onTap で
> チェックが切り替わります）。ネイティブの checkbox に indeterminate は
> ないため、一部選択の状態は件数のテキストでのみ表現されます。キーボード
> ナビゲーションは端末側にキーボードイベントがないため実装しません。
> パネルのタイトル / 空状態のテキストはデフォルトで言語パックを使用し、
> `left-title` / `right-title` で上書きできます。

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> リスト 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="検索内容を入力" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> りんご</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> ぶどう</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> リスト 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> バナナ</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> マンゴー</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'りんご' },
      { key: 2, label: 'バナナ' },
      { key: 3, label: 'ぶどう', disabled: true },
      { key: 4, label: 'マンゴー' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

`value` に配列を渡すと制御モード（各端の modelValue と等価）となり、
`input` イベントを外側が書き戻す必要があります。`value` を渡さない場合は
コンポーネント内部の状態を使用します。チェックはあくまでドラフトであり、
中央のボタンをタップしたときに移動が行われて `input` / `change` が発火します
（`direction` は `left-to-right` / `right-to-left`）。

## パネルタイトルのカスタマイズと無効化

```xml
<lh-transfer data="{{transferData}}" left-title="未選択のフルーツ" right-title="選択済みフルーツ"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | ソース側（左）のキーの集合。配列を渡すと制御、それ以外は内部状態 | array | — |
| data | 全データ（key に基づき左右に振り分け。item は disabled を指定可能） | array | `[]` |
| left-title | 左パネルのタイトル（未指定時は言語パックを使用） | string | 言語パック `transfer.sourceTitle` |
| right-title | 右パネルのタイトル（未指定時は言語パックを使用） | string | 言語パック `transfer.targetTitle` |
| disabled | 無効化するか | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | 値の同期（v-model セマンティクス、制御モードでは value を書き戻す必要） | `{ value }` |
| onChange | 移動後に発火 | `{ value, direction }` |
