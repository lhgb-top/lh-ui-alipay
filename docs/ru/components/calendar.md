# Календарь

Календарная сетка с поддержкой трёх режимов выбора: single / range / multiple. Значение имеет форму **строки**: single → `yyyy-MM-dd`; range → `start ~ end`; multiple → несколько дат через запятую.

> В режиме панели по умолчанию сетка развёрнута постоянно (visible по умолчанию true); в режиме input панель позиционируется absolute под полем ввода, видимость управляется через `visible`.
> Навигация по годам и месяцам / выбор полупериода в range — внутреннее состояние компонента, наружу не открывается.
> min-date / max-date задают диапазон выбора (инвертированный диапазон нормализуется функцией share normalizeCalendarSpan).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">Ноябрь 2026</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">Сегодня</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">Вс</span>
        <span class="lh-calendar__weekday">Пн</span>
        <span class="lh-calendar__weekday">Вт</span>
        <span class="lh-calendar__weekday">Ср</span>
        <span class="lh-calendar__weekday">Чт</span>
        <span class="lh-calendar__weekday">Пт</span>
        <span class="lh-calendar__weekday">Сб</span>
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
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## Выбор диапазона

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

Значение range имеет форму `2026-11-01 ~ 2026-11-05`; первое нажатие включает подсветку полупериода, второе нажатие после нормализации выдаёт значение.

## Режим поля ввода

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

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Привязанное значение (строковая форма, см. контракт в начале документа) | string | — |
| selection | Режим выбора (single / range / multiple) | string | `single` |
| min-date | Нижний предел выбора (`yyyy-MM-dd`) | string | — |
| max-date | Верхний предел выбора (`yyyy-MM-dd`) | string | — |
| first-day-of-week | Первый день недели (0=воскресенье … 6=суббота) | number | `0` |
| input-mode | Режим срабатывания через поле ввода | boolean | `false` |
| visible | Показывать ли панель (управляемое в режиме input) | boolean | `true` |
| z-index | Уровень слоя (для панели в режиме input; если не задан, используется глобальная конфигурация) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение результата выбора | `{ value }` |
| onSelect | Нажатие по дате | `{ value, year, month, day }` |
| onVisibleChange | Изменение видимости (режим input) | `{ visible }` |
