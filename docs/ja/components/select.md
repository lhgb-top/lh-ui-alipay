# Select セレクト

ドロップダウンセレクトです。選択肢データは `options` prop で渡し、表示・非表示は受控（`visible` prop、lh-dropdown と同仕様）です：トリガーをタップすると `visible-change` を発火し、外層が表示・非表示を決定します。

> 端末側に hover / キーボードのセマンティクスはありません：方向キーのハイライト経路は実装されず、選択肢のタップがそのまま選択となります。filterable のフィルタ文字列はコンポーネントの内部状態です（選択後にクリア）。DOM 計測と popper ランタイムはありません：パネルの配置は scss プリセット（祖先の相対配置 + ドロップダウンの絶対配置）で、パネル外のインターセプト層は構造的要素です。複数選択 / リモート検索は端末側でサポートされません。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">上海</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">北京</div>
        <div class="lh-select__option lh-select__option--selected">上海</div>
        <div class="lh-select__option lh-select__option--disabled">広州</div>
        <div class="lh-select__option">深セン</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="都市を選択"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: '北京', value: 'beijing' },
      { label: '上海', value: 'shanghai' },
      { label: '広州', value: 'guangzhou', disabled: true },
      { label: '深セン', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | 現在の値（options[].value のいずれか；null / 一致しない場合は未選択とみなす） | string / number / boolean | `null` |
| options | 選択肢データ（label / value / disabled） | array | `[]` |
| placeholder | プレースホルダー文案（未指定時は言語パック「選択してください」を参照） | string | — |
| disabled | 無効化するか | boolean | `false` |
| clearable | クリア可能か | boolean | `false` |
| filterable | フィルタ可能か（トリガー内の入力で label によるフィルタ） | boolean | `false` |
| size | サイズ（small / medium / large） | string | グローバル設定 / `medium` |
| visible | ドロップダウンパネルを展開するか（受控） | boolean | `false` |
| popper-class | ドロップダウンのカスタムクラス | string | — |
| z-index | 重ね順（未設定時はグローバル設定に従う） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 選択肢の選択 | `{ value, option, index }` |
| onClear | クリアボタンのタップ | — |
| onVisibleChange | 表示・非表示の変化 | `{ visible }` |
| onClose | パネルを閉じる（選択肢タップ / マスクタップ） | — |
