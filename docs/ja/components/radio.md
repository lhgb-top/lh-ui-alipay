# Radio ラジオボタン

選択ルール（share の `isRadioChecked` が真源）：`model-value` がその項目の `value` と `Object.is` で等しい場合に選択となります。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">項目 A（選択中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">項目 B</span>
    </label>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-radio label="項目 A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="項目 B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | その項目の値 | any | — |
| label | ラベル文案 | string | — |
| disabled | 無効化 | boolean | `false` |
| model-value | 現在の選択値 | any | — |
| type | セマンティックタイプ（success / warning / error / info / danger） | string | `primary` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラベル以外のカスタムコンテンツ |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 項目の選択 | `{ value }` |
