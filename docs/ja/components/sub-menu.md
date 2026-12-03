# SubMenu サブメニュー

ナビゲーションのサブメニュー（タイトル + 矢印 + 縦向きインラインパネル）です。lh-menu のデータ駆動コンテナと組み合わせるか、自由に組み立てて使用します。

> 端末側の適用：wxapp のコンテキスト（mode / collapse / openeds）はコンテナが relations 経由でブロードキャストし、縦向きインライン / 横向き折りたたみのポップアウト（root-portal + popper）の二つの形態があります。支付宝端末ではコンテナが items データ駆動の単一コンポーネント（relations 登録のインターフェースがなく）、本コンポーネントは**縦向きインライン形態のみ**を提供します（expanded / active は宣言型 props で、タイトルのタップ時に toggle を発火して使用側が書き戻します）。横向き / 折りたたみ状態のポップアウトパネルは、コンテナ lh-menu のデータ駆動 popper パネルが担います。ネストした sub-menu はサポートしません（wxapp と同様に保留）。

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">商品管理 <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">商品一覧</div>
          <div class="lh-menu-item">商品の追加</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">注文管理（無効） <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-sub-menu index="goods" title="商品管理" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">商品一覧</lh-menu-item>
</lh-sub-menu>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index | 一意の識別子（toggle のコールバック引数） | string | `''` |
| title | タイトル | string | `''` |
| disabled | 無効化 | boolean | `false` |
| active | アクティブ状態（下位の item がアクティブになった時に使用側から指定） | boolean | `false` |
| expanded | 展開状態（制御可能。タイトルのタップで toggle を発火して使用側が書き戻し） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onToggle | タイトルのタップ | `{ index, opened }` |
