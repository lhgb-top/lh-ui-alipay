# TimePicker 時刻ピッカー

時刻を選択します。値の形態は format でフォーマットされた時刻**文字列**（例: `09:30:00`）で、
双方向の変換は share の parseTime / formatTime を経由します。

> 表示の制御：コンポーネント自体は `visible` を保持せず、トリガー /
> マスク / キャンセルのタップはイベントを発火するだけです。
> 端末側にホイールピッカーのネイティブセマンティクスはありません。時刻の列は
> タップ式リストで表示されます。列項目のタップで即座に `change` を発火し、
> `confirm` が最終値を発火します。列数は format に現れる HH / mm / ss の
> トークンによって決まります。share の isRange（時間帯選択）と無効化コールバックの
> 契約は端末側に公開されず、範囲選択は time-picker を二つ組み合わせて実現します。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">時</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">分</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">秒</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>キャンセル</span>
          <span>確認</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="時刻を選択してください"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | パネルを表示するか（制御） | boolean | `false` |
| value | バインド値（format でフォーマットされた時刻文字列） | string | — |
| format | フォーマット文字列（現れる HH / mm / ss トークンがパネルの列を決定） | string | `HH:mm:ss` |
| size | サイズ（small / medium / large） | string | `medium` |
| disabled | 無効化するか | boolean | `false` |
| clearable | クリア可能か | boolean | `false` |
| placeholder | プレースホルダーテキスト（未指定時は言語パック「请选择时间」） | string | — |
| hour-step | 時のステップ | number | `1` |
| minute-step | 分のステップ | number | `1` |
| second-step | 秒のステップ | number | `1` |
| z-index | 重ね合わせ順（未設定時はグローバル設定） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 列項目のタップ（リアルタイム選択）/ クリア | `{ value }` |
| onConfirm | 確認ボタンのタップ（パネルの現在の選択） | `{ value }` |
| onClear | クリアボタンのタップ | — |
| onVisibleChange | 表示の変化 | `{ visible }` |
| onClose | 閉じる（マスク / キャンセル） | `{ reason }`（maskClick / cancel） |
