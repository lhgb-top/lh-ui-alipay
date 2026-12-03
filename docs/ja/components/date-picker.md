# DatePicker 日付ピッカー

日付または日付区間を選択します。値の形態は format でフォーマットされた**文字列**です（properties は
Date を保持できません）：単一選択は `yyyy-MM-dd`、range は `start ~ end`、双方向の変換は share の
parseDate / formatDate を使用します。

> 表示・非表示は制御：コンポーネント自身は `visible` を保持せず、トリガー / マスク / キャンセルのタップはイベントのみ発火します。
> パネルは fixed で中央にポップアップ（popper の計測なし）、マスクとパネルは catchTouchMove でスクロール貫通をインターセプトします。
> 年月のナビゲーション / ビューの切替（日 → 月 → 年）/ range の途中状態はコンポーネント内部の状態であり、外部には公開しません。
> mode=date は日付をタップ選択すると即座に値が出ます。datetime は確認ボタンが必要です（パネル内の時間要素をマージします）。

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026年 11月</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">日</span>
          <span class="lh-date-picker-panel__weekday">月</span>
          <span class="lh-date-picker-panel__weekday">火</span>
          <span class="lh-date-picker-panel__weekday">水</span>
          <span class="lh-date-picker-panel__weekday">木</span>
          <span class="lh-date-picker-panel__weekday">金</span>
          <span class="lh-date-picker-panel__weekday">土</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">キャンセル</span>
          <span class="lh-date-picker-panel__btn">確定</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="日付を選択してください"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## 区間選択

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

range の value は `2026-11-01 ~ 2026-11-05` の形態です。1 回目のタップで途中状態をハイライトし、
2 回目のタップで正規化（start ≤ end）して値が出ます。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| visible | パネルを表示するか（制御） | boolean | `false` |
| value | バインド値（format でフォーマットされた文字列、range は `start ~ end`） | string | — |
| mode | 選択モード（date / datetime / month / year / range） | string | `date` |
| size | サイズ（small / medium / large） | string | `medium` |
| disabled | 無効化するか | boolean | `false` |
| clearable | クリア可能か | boolean | `false` |
| placeholder | プレースホルダーテキスト（未指定時は言語パッケージの「日付を選択」） | string | — |
| format | フォーマット文字列（トークン yyyy / MM / dd / HH / mm / ss、未指定時は mode から推論） | string | — |
| first-day-of-week | 週の開始曜日（0=日曜 … 6=土曜） | number | `0` |
| min-date | 選択可能な下限（value と同一のフォーマット） | string | — |
| max-date | 選択可能な上限（value と同一のフォーマット） | string | — |
| z-index | 重ね順（未指定時はグローバル設定） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 値の変化（日付のタップ選択 / クリア） | `{ value }` |
| onConfirm | 確定ボタンのタップ | `{ value }` |
| onClear | クリアボタンのタップ | — |
| onVisibleChange | 表示・非表示の変化 | `{ visible }` |
| onClose | 閉じる（マスク / キャンセル） | `{ reason }`（maskClick / cancel） |
