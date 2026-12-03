# Navbar ナビゲーションバー

アプリケーションレベルのナビゲーションセマンティクスバー：タイトルを中央に配置 +
左右の操作領域（文字 / アイコンのいずれかがあれば描画）、高さ 44px
（ネイティブ血脈の navbar トークンに揃える）、`fixed` で上部に固定
（z-index 1000、floating-panel と浮層スタックより低い）+ 崩れ防止の
スペースブロック。ナビゲーション存在の判定、クラス名とアクセシビリティ
ラベルは share core の純粋関数経由です。

> **プラットフォーム差異（登録）**：`placeholder` は「デフォルトで fixed に
> 従う」三態セマンティクスですが、ミニプログラムの Boolean property に
> undefined 形態はないため、任意の型として宣言しています
> （`type: null`）：未指定 = `fixed` に従う；明示的な `false` でのみ
> スペース確保をオフにします。アイコンは iconfont のセマンティッククラス
> （`lh-iconfont lh-iconfont--{{name}}`）経由、純アイコンの左側ボタンの
> 読み上げ名は share locales の「戻る」フォールバック経由です。
> イベント `left-click` / `right-click` は AXML では `onLeftClick` /
> `onRightClick` としてバインドします（ハイフンを含むイベント名 →
> キャメルケースのバインディング）。

## 基本的な使い方

```xml
<lh-navbar title="注文の詳細" left-text="戻る" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## 上部固定 + スペース確保

`fixed` で固定した場合、デフォルトで 44px のスペースブロックを描画します
（`placeholder` が未指定の時は `fixed` に従います）；
レイアウト側にすでにスペースがあれば明示的にオフにできます：

```xml
<lh-navbar title="ホーム" fixed="{{true}}"></lh-navbar>
<lh-navbar title="ホーム" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## 右側の操作領域

文字とアイコンを同時に表示できます：

```xml
<lh-navbar title="設定" right-text="もっと見る" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## ボーダーなし

`bordered` はデフォルトで `true`（底部の仕切り線）です、`false` を渡すと
取り除きます：

```xml
<lh-navbar title="シンプルなナビゲーション" bordered="{{false}}"></lh-navbar>
```

## アクセシビリティ

ルートノードは `aria-role="nav"` + `aria-label`（`title` を優先、
それ以外は share のフォールバック識別子）；純アイコンの左側ボタンには
さらに `aria-label` があります（`left-text` を優先、それ以外は locales の
「戻る」）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | 中央のタイトル | `string` | `''` |
| left-text | 左側ボタンの文字（left-icon と同時に表示可能） | `string` | `''` |
| left-icon | 左側のアイコン名 | `string` | `''` |
| right-text | 右側ボタンの文字（right-icon と同時に表示可能） | `string` | `''` |
| right-icon | 右側のアイコン名 | `string` | `''` |
| bordered | 底部の仕切り線 | `boolean` | `true` |
| fixed | 上部に固定 | `boolean` | `false` |
| placeholder | fixed 時の崩れ防止スペース（未指定 = fixed に従う） | `boolean` | `undefined` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| left-click | 左側の領域をタップ（左側の領域が未描画でもエラーを投げない） | なし |
| right-click | 右側の領域をタップ（右側の領域が未描画でもエラーを投げない） | なし |
