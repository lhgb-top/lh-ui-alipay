# Tabs タブ

内容に関連がありながら異なるカテゴリーに属するデータ集合を切り分けます。タブの
データは `items` prop で渡します（データ駆動、スロットの子コンポーネントを
代替）。パネルの内容はデフォルトスロットが担い、アクティブな name に従って
条件付きで描画されます。

> 制御のセマンティクス：タブを切り替えても `input` / `tab-change`
> イベントを発火するだけで、外側が `model-value` を書き戻します。
> キーボードナビゲーション（方向キー / Home / End / Delete）は端末側に
> キーボードイベントがないため実装しません。

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">ユーザー管理</div>
      <div class="lh-tabs__tab">設定管理</div>
      <div class="lh-tabs__tab">ロール管理</div>
    </div>
    <div class="lh-tabs__content">パネルの内容は activeName に従って条件付きで描画されます</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">ユーザー管理パネル</view>
  <view a:if="{{activeName === 'config'}}">設定管理パネル</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'ユーザー管理' },
      { name: 'config', label: '設定管理' },
      { name: 'role', label: 'ロール管理', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在アクティブなタブの name（制御された v-model） | string | — |
| items | タブデータ（name / label / disabled） | array | `[]` |
| type | 外観（line 線 / card カード） | string | `line` |
| closable | タブを閉じられるか | boolean | `false` |
| addable | 新規ボタンを表示するか | boolean | `false` |
| tab-position | タブの位置（top / bottom） | string | `top` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | パネルの内容（使用側がアクティブな name に応じて条件付き描画） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onInput | アクティブタブの変化（v-model の経路） | `{ value }` |
| onTabChange | アクティブタブの変化 | `{ name }` |
| onTabRemove | タブを閉じる | `{ name }`（閉じたのがアクティブタブの場合は input / tab-change も連動して発火） |
| onTabAdd | 新規ボタンのタップ | — |
