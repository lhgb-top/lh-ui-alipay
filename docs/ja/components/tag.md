# Tag タグ

マークと選択に使うタグです。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">タグ</span>
    <span class="lh-tag lh-tag--success">成功</span>
    <span class="lh-tag lh-tag--warning">警告</span>
    <span class="lh-tag lh-tag--danger">危険</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">角丸</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">アウトライン</span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-tag type="primary">タグ</lh-tag>
<lh-tag type="success">成功</lh-tag>
<lh-tag type="warning">警告</lh-tag>
<lh-tag type="danger">危険</lh-tag>
```

## 閉じ可能

```xml
<lh-tag closable type="primary" onClose="onClose">閉じ可能</lh-tag>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | タイプ（default / primary / success / warning / danger / info） | string | `default` |
| size | サイズ | string | グローバル設定または `medium` |
| closable | 閉じ可能 | boolean | `false` |
| disabled | 無効化（close を発火しない） | boolean | `false` |
| round | 角丸 | boolean | `false` |
| hit | アウトライン形態 | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | タグのテキスト |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onClose | 閉じるボタンのタップ | — |
