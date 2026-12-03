# TreeSelect ツリーセレクト

トリガー + 内包 lh-tree パネルのツリーセレクトです（TDesign / Ant Design Mini
いずれも提供）。

> 端末側の適応：share core に tree-select モジュールはなく、wxapp / uniapp 端と
> 同構です（ツリーのすべての純粋ロジックは lh-tree が core/tree の純関数を消費し、
> 本コンポーネントはゼロコピー。内包する lh-tree は json の usingComponents の
> 相対パスで組み合わせます）。パネルはコンポーネントツリー内でインラインの
> fixed style により配置され（root-portal なし）+ SelectorQuery による計測 +
> share popper の純粋数学（幅はトリガーに追従）を行います。パネルは a:if で
> 制御され、開くたびにツリーが再マウントされ、現在の値が default-*--keys の
> 初期値になります（端末内のツリーは非制御状態で、open の再構築がすなわち
> 値の再表示口径です）。単一選択はノードのタップで選択して閉じます。
> 複数選択のチェックは checkbox で行い、親子が連動します。wxapp の
> update:model-value イベントは端末側では change が担います。

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">華東 / 浙江</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="地域を選択"
  onChange="onChange"
></lh-tree-select>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| data | ツリーデータ（key / label / children / disabled） | array | `[]` |
| model-value | 現在の値（単一選択は string / 複数選択は string[]） | string / string[] | `null` |
| multiple | 複数選択（チェックボックスを表示、親子が連動） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| placeholder | プレースホルダーテキスト | string | `''` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 選択の変化 | `{ value }` |
