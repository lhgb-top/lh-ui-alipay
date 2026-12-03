# Collapse 折りたたみパネル

コンテンツ領域を折りたたみ / 展開する、モバイルでよく使われるコンポーネント（Ant Design Mini / Vant / TDesign にも同等の実装があります）。

> 端末側の適用：share の Collapse + CollapseItem の 2 コンポーネント（provide/inject）を **items データ駆動**の
> 単一コンポーネントに変更します（lh-tabs の先例と同じ）。制御（`active-names` を外層が保持しタップ時に change のみ発火）/ 非制御の双モードです。
> 展開アニメーションは share の `grid-template-rows 0fr/1fr` を再利用します（`--active` クラスが駆動、JS による高さ計測なし）。
> Item の内容は `content` のプレーンテキストのみサポートします。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第 1 項</div>
        <span class="lh-collapse__arrow"></span>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">これは第 1 項の折りたたみ内容です。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">第 2 項（折りたたみ状態）</div>
        <span class="lh-collapse__arrow"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-collapse active-names="{{activeNames}}" items="{{items}}" onChange="onChange"></lh-collapse>
```

```ts
Page({
  data: {
    activeNames: ['1'],
    items: [
      { name: '1', title: '第 1 項', content: 'これは折りたたみ内容です。' },
      { name: '2', title: '第 2 項', content: 'タップで展開します。' },
    ],
  },
  onChange(e) { this.setData({ activeNames: e.detail.activeKeys }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| active-names | 展開項目（配列または単一値、指定すると制御モード、未指定時はコンポーネントが自身で保持） | string / string[] | — |
| items | パネル項目（name / title / content / disabled） | array | `[]` |
| accordion | アコーディオンモード（同時に展開できるのは 1 項目のみ） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 展開状態の変化 | `{ activeKeys, name, expanded }` |
