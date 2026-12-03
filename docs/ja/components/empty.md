# Empty 空の状態

空状態のプレースホルダー：イラストアイコン + 説明 + 操作領域です。

> 端内の差異：デフォルトの水墨画イラストは svg 形態ですが、ミニプログラムは
> `<svg>` をサポートしません——iconfont のイラストアイコンにダウングレードします；
> カスタムイラストは `image` prop で指定します。vue3 / uniapp 端のデフォルトスロットの
> イラストは、ミニプログラムがスロットの内容を検知できないためサポートされません。

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">ここは空っぽです</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-empty description="ここは空っぽです"></lh-empty>
```

## カスタム画像と操作領域

```xml
<lh-empty image="https://…/empty.png" description="関連する結果が見つかりませんでした">
  <lh-button slot="actions" size="small" type="primary">ホームに戻る</lh-button>
</lh-empty>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| description | 空状態の説明テキスト | string | — |
| image | カスタム画像の URL（デフォルトのイラストアイコンを差し替え） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| actions | 底部の操作領域（ボタングループ） |
