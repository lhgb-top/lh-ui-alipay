# Divider 区切り線

コンテンツを区切る区切り線です。水平 / 垂直、およびテキスト付きの形式をサポートします。

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">第一章</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">第二章</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## テキスト付き

> 端末間の差異：vue3 / uniapp 端ではデフォルトスロットがテキストを担いますが、
> ミニプログラムはスロットにコンテンツがあるか検知できないため、
> 端内の等価な prop は `text` です（スロットの内容はテキストの後に結合して表示されます）。

```xml
<lh-divider text="第一章"></lh-divider>
<lh-divider text="左寄せ" label-position="left"></lh-divider>
<lh-divider text="点線" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| dashed | 破線 | boolean | `false` |
| text | テキスト（端内の等価な形式、上記の差異説明を参照） | string | — |
| label-position | テキストの配置（left / center / right） | string | `center` |
| border-style | 罫線のスタイル（dashed / dotted）、dashed より優先 | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | text テキストの後に追加される内容（上記の端内差異説明を参照） |
