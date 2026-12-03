# Link リンク

セマンティック色 + 下線スタイルのテキストリンク（Ant Design Mini / TDesign ともに提供）。

> 端末側の適応：a タグのナビゲーションセマンティクスはなく、タップは
> 一律に click イベント経由でビジネス層に渡します；hover 時の下線スタイルは
> 端末側では適用されません（ホバーのセマンティクスがないため）、always / none
> スタイルは logic 層のインライン style として text ノードに適用されます。

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">デフォルトリンク</div>
    <div class="lh-link lh-link--primary">メインリンク</div>
    <div class="lh-link lh-link--success">成功リンク</div>
    <div class="lh-link lh-link--warning">警告リンク</div>
    <div class="lh-link lh-link--danger">危険リンク</div>
    <div class="lh-link lh-link--info">情報リンク</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">常時下線</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">下線なし</div>
    <div class="lh-link lh-link--primary lh-link--disabled">無効リンク</div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">詳細を表示</lh-link>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | セマンティックタイプ（default / primary / success / warning / danger / info） | string | `default` |
| underline | 下線スタイル（always / hover / none；hover は端末側では下線なしで描画） | string | `hover` |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClick | タップ（無効時は発火しない） | `{}` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | リンクの文案 |
| prefix / suffix | 前後のアイコン領域 |
