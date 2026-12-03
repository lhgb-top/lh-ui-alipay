# Checkbox チェックボックス

自描画のビュー形態（各端でコンポーネントの見た目を統一）、チェックマークは iconfont を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">チェック済み</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">未チェック</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">無効</span>
    </label>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方（単項の制御）

```xml
<lh-checkbox label="利用規約に同意" checked="{{checked}}" onChange="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## リストの複数選択（集合を自身で管理）

```xml
<lh-checkbox
  a:for="{{options}}"
  a:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  onChange="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 では `lh-checkbox-group` コンポーネントが集合のセマンティクスを管理します（各端の form コンポーネントに準拠）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | この項目の値（集合モードで収集） | any | — |
| label | ラベルテキスト | string | — |
| disabled | 無効化 | boolean | `false` |
| checked | 制御されたチェック状態 | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラベル以外のカスタム内容 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 切替 | `{ checked, value }` |
