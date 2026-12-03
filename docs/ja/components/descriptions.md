# Descriptions 記述リスト

キーと値の情報をグループ化して表示するリスト（plus / uniapp と同等、3 ライブラリのミニプログラム端にはない——本倉の差別化項目）。

> 端末側の適用：`column` は固定の prop です（ミニプログラムにメディア / コンテナクエリがなく、plus のレスポンシブなフォールバックは使用不可、デフォルト 3）。
> `direction` / `size` の契約フィールドは端末側で保持しません。dl/dt/dd は view + share の BEM クラスに置き換え、
> 行内のレイアウトはインライン flex + パーセンテージの basis で、スタイルは styleToString でシリアライズします。

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">ユーザー情報</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">ユーザー名</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">電話番号</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">居住地</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">杭州</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-descriptions title="ユーザー情報" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'ユーザー名', value: 'lhgb' },
      { label: '備考', value: '複数列にまたがる表示', span: 3 },
    ],
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル（指定時にのみタイトル領域を描画） | string | — |
| column | 1 行あたりの列数（固定値、レスポンシブなフォールバックなし、不正値は 1 にフォールバック） | number | `3` |
| border | ボーダーモード | boolean | `false` |
| items | 項目（label / value / span） | array | `[]` |

## Item の構造

| フィールド | 説明 | 型 |
| --- | --- | --- |
| label | ラベル | string |
| value | 内容（number は文字列に正規化） | string / number |
| span | またがる列数（column にクランプされ、行をまたいで折り返す） | number |

## Events

本コンポーネントは純粋な表示型で、出力イベントはありません。
