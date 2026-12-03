# Timeline タイムライン

時間の流れの情報を視覚的に提示します。項目データは `items` prop で渡します
（データ駆動、スロットの子コンポーネントを代替）。接続線と円点は share の
スタイルで描画される、純粋な表示コンポーネントで、イベントはありません。

> カスタムの項目円点（dot スロット）は端末側に提供されず、share スタイルの
> 円点に統一されます。項目のセマンティックタイプ：primary / success /
> warning / danger。hollow は中空の項目です。

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">申請を提出</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">審査却下：資料不足</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">再提出待ち</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: '申請を提出', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: '審査通過', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: '審査却下：資料不足', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: '再提出待ち', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| items | 項目データ（timestamp / content / type / hollow） | array | `[]` |
| mode | レイアウトモード（left 左側 / alternate 左右交互） | string | `left` |

## Events

なし（純粋な表示コンポーネント）。
