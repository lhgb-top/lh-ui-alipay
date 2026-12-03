# Сетка

Сетка CSS Grid на 24 колонки: контейнер `lh-row` + колонки `lh-col`.

> Различие между платформами: адаптивные контрольные точки (xs~xl) не
> предоставляются — в мини-программах нет matchMedia (на стороне uniapp в MP
> также выполняется фиксированный откат к xs); межколоночный интервал `gutter`
> пока отложен (на uniapp он передаётся через provide/inject, которых в
> мини-программах нет).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Смещение колонок и выравнивание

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

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| justify | Расположение по главной оси (start / center / end / space-between / space-around) | string | `start` |
| align | Выравнивание по поперечной оси (top / middle / bottom; center — совместимый псевдоним middle) | string | `top` |
| wrap | Перенос строк | boolean | `true` |

## Row Slots

| Слот | Описание |
| --- | --- |
| default | Колонки сетки (lh-col) |

## Col Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| span | Число занимаемых колонок (24-колоночная сетка; 0 = не занимает колонку, только позиционируется) | number | `24` |
| offset | Число колонок смещения слева | number | `0` |
| push | Число колонок сдвига вправо | number | `0` |
| pull | Число колонок сдвига влево | number | `0` |

## Col Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое колонки |
