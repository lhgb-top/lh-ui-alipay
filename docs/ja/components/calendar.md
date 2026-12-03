# Calendar カレンダー

カレンダービューです。単一選択 / 範囲選択 / 複数選択の三つの選択モードを
サポートします。値の形式は**文字列**です：
single → `yyyy-MM-dd`；range → `start ~ end`；multiple → カンマ区切りの
複数の日付。

> デフォルトのパネルモードではそのまま展開表示します（visible のデフォルトは
> true）。input モードではパネルは入力フィールドの下方に absolute で配置され、
> 表示・非表示は `visible` で制御します。
> 年月のナビゲーション / range の途中状態はコンポーネントの内部状態で、
> 外部には公開しません。
> min-date / max-date が選択可能範囲を構成します（逆順の範囲は share の
> normalizeCalendarSpan で正規化します）。

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">2026年 11月</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">今日</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">日</span>
        <span class="lh-calendar__weekday">月</span>
        <span class="lh-calendar__weekday">火</span>
        <span class="lh-calendar__weekday">水</span>
        <span class="lh-calendar__weekday">木</span>
        <span class="lh-calendar__weekday">金</span>
        <span class="lh-calendar__weekday">土</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## 範囲選択

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

range の value は `2026-11-01 ~ 2026-11-05` という形式になります。
最初のタップで途中状態のハイライトに入り、二回目のタップで正規化後に
値が出ます。

## 入力フィールドモード

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | バインド値（文字列形式、ファイル頭の契約を参照） | string | — |
| selection | 選択モード（single / range / multiple） | string | `single` |
| min-date | 選択可能な下限（`yyyy-MM-dd`） | string | — |
| max-date | 選択可能な上限（`yyyy-MM-dd`） | string | — |
| first-day-of-week | 週の開始曜日（0=日曜 … 6=土曜） | number | `0` |
| input-mode | 入力フィールドトリガーモード | boolean | `false` |
| visible | パネルを表示するか（input モードで制御可能） | boolean | `true` |
| z-index | 重なり順（input モードのパネル用、未設定時はグローバル設定に従う） | number | グローバル設定 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| onChange | 選択結果の変化 | `{ value }` |
| onSelect | 日付をタップ | `{ value, year, month, day }` |
| onVisibleChange | 表示・非表示の変化（input モード） | `{ visible }` |
