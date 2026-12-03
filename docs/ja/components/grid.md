# Grid グリッド

24 列制の CSS Grid グリッドです：`lh-row` コンテナ + `lh-col` 列。

> 端内の差異：レスポンシブブレイクポイント（xs~xl）は開放しません——
> ミニプログラムに matchMedia はなく（uniapp 端の MP も同様に xs に固定ダウングレード）、
> `gutter` の列間隔は後回しです（uniapp 端は provide/inject で配信しますが、
> ミニプログラムにその機構はありません）。

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">実機レンダリングではありません · 実際の見た目は開発者ツールのプレビューで確認してください</p>

## 基本的な使い方

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## 段のオフセットと整列

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| justify | 主軸の並び（start / center / end / space-between / space-around） | string | `start` |
| align | 交差軸の整列（top / middle / bottom；center は middle の互換エイリアス） | string | `top` |
| wrap | 折り返すか | boolean | `true` |

## Row Slots

| スロット | 説明 |
| --- | --- |
| default | グリッド列（lh-col） |

## Col Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| span | 占める列数（24 グリッド制、0 = 列を占めず位置決めのみ） | number | `24` |
| offset | 左側のオフセット列数 | number | `0` |
| push | 右へのシフト列数 | number | `0` |
| pull | 左へのシフト列数 | number | `0` |

## Col Slots

| スロット | 説明 |
| --- | --- |
| default | 列のコンテンツ |
