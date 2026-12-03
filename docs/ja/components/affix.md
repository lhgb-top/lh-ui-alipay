# Affix 固定

ページ要素を指定した位置に固定します（TDesign / Ant Design Mini の Sticky と
同種のコンポーネント）。

> 端末側では二つのパスを使い分けます（ヘッダコメントに登録済み、実測は今後反映）：
> `offset-top` のみの場合は **CSS sticky** を使用します（`position: sticky; top: Npx` の
> インラインマッピング、計測なし）。`offset-bottom > 0` または target 指定時は
> **精密モード**に入ります — ready 段階でプレースホルダ rect を計測して基準とし、
> スクロール入力は利用者が `scroll-top` prop に書き戻します（ページの
> onPageScroll / scroll-view の onScroll）。これを share の `isAffixFixed` 純関数に
> 渡します。fixed による脱フロー後の等高プレースホルダにはインライン style を
> 使用します（share にプレースホルダ BEM はなく、class を新造することは禁止です）。
>
> 制限：コンポーネントは祖先のスクロールコンテナを監視できないため、
> `scroll-top` をバインドしないと精密パスは機能しません。

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">吸上部要素</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">吸上部要素</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| offset-top | 上部からのオフセット（px；これのみ指定すると CSS sticky） | number | `0` |
| offset-bottom | 下部からのオフセット（>0 で精密モード） | number | `0` |
| disabled | 固定を無効化 | boolean | `false` |
| scroll-top | スクロール位置の書き戻し（精密モードのスクロール入力、利用者がバインド） | number | `0` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 固定するコンテンツ |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onFixedChange | 固定状態の変化 | `{ fixed }` |
