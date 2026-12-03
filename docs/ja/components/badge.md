# Badge バッジ

コンテンツの右上角に表示されるバッジです：数字、ドット、またはテキスト。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">メッセージ</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">上限</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">ドット</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-badge value="12"><lh-button size="small">メッセージ</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">上限</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">ドット</lh-button></lh-badge>
<lh-badge content="新"><lh-button size="small">テキスト</lh-button></lh-badge>
```

## セマンティック色と非表示

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

値が 0 の場合はデフォルトで非表示になり、`show-zero` で表示できるように
なります。`hidden` は無条件で非表示にします。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | セマンティック色（default / primary / success / warning / danger / info） | string | `danger` |
| value | バッジの値（数字が max を超えると `max+` と表示、文字列はそのまま） | string / number | `''` |
| size | サイズ（small / large；空文字列はデフォルト） | string | — |
| max | 数字の上限値 | number | `99` |
| is-dot | ドット形態 | boolean | `false` |
| hidden | バッジを非表示 | boolean | `false` |
| show-zero | 値が 0 の場合に表示するか | boolean | `false` |
| content | カスタムテキスト（value より優先） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | マーク対象のコンテンツ |
