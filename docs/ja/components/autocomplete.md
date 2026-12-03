# Autocomplete オートコンプリート

入力と同時にフィルタリングするオートコンプリート入力フィールドです
（Ant Design Mini / TDesign いずれも提供しています）。

> 端末側への適応：パネルはコンポーネントツリー内でインライン fixed style により
> 配置することを推奨します（root-portal なし、本リポジトリの浮層の既存例と同じ） +
> ページ内に透明マスクを配置します。配置は SelectorQuery の計測 + share popper の
> 純粋数学（AGENTS 五.8 の浮層口径）で行い、計測失敗時はパネルを非表示の
> プレースホルダとして保持します。選択時は label を書き戻し、change は value を
> 送信します（share 契約）。キーボードナビゲーション（上下のハイライト / Esc /
> Enter）はサポートしません：ミニプログラムの input にはキーイベントがありません。
> wxapp の update:model-value イベントは、端末側では change で担います
> （ハイフン + コロンを含む名前は AXML でバインドできないため）。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="北 / 上 と入力してみてください" readonly />
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="入力してフィルタ"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 現在の値（入力状態では検索文字列、選択後は option の value） | string | `''` |
| options | 選択肢（label は表示と入力の書き戻し、value は送信、disabled 指定可） | array | `[]` |
| case-sensitive | フィルタで大文字小文字を区別するか | boolean | `false` |
| trim | フィルタ前に検索文字列を trim するか | boolean | `true` |
| placeholder | プレースホルダー | string | `''` |
| disabled | 無効化 | boolean | `false` |
| open-on-focus | フォーカス時にサジェストパネルを展開するか | boolean | `true` |
| placement | ポップアップ方位 | string | `bottom` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 入力 / 選択時の書き戻し | `{ value }` |
| onSelect | 選択肢を選択 | `{ value, option }` |
| onVisibleChange | パネルの表示・非表示 | `{ visible }` |
| onFocus | 入力フィールドのフォーカス | `{}` |
