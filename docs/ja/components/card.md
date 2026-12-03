# Card カード

情報を集約するカードコンテナです。タイトル、読み込み中のスケルトン、
タップ状態をサポートします。

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">山水小記</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">蜉蝣を天地に寄せ、沧海の一粟に渺たり。</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-card title="山水小記">
  <text>蜉蝣を天地に寄せ、沧海の一粟に渺たり。</text>
</lh-card>
```

## クリック可能と footer スロット

```xml
<lh-card title="クリック可能なカード" clickable onClick="onCardTap">
  <text>カード全体をタップすると click イベントが発火します。</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">footer スロット</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## 読み込み状態

`loading` の場合、コンテンツ領域は三行のスケルトンでプレースホルダされます
（share のスタイルソースにある光が横切るアニメーション）：

```xml
<lh-card title="読み込み中" loading></lh-card>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | カードのタイトル（extra の名前付きスロットでタイトル行右側のコンテンツを拼接可能） | string | — |
| shadow | シャドウ表示のタイミング（always / hover / never；ミニプログラムに hover はなく、hover 指定時は always として描画） | string | `always` |
| clickable | カード全体をクリック可能にするか（タップ時に click を発火） | boolean | `false` |
| loading | 読み込み状態：コンテンツ領域をスケルトンでプレースホルダ | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | カードのコンテンツ |
| extra | タイトル行右側のコンテンツ（title と組み合わせて使用） |
| footer | カード下部の操作領域 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | カード全体のタップ（clickable の場合のみ発火） | — |
