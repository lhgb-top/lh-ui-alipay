# Выбор даты

Компонент для выбора даты или диапазона дат. Значение имеет форму **строки**, отформатированной согласно format (properties не могут хранить Date): для одиночного выбора `yyyy-MM-dd`, для range — `start ~ end`; двустороннее преобразование идёт через share parseDate / formatDate.

> Видимость управляемая: сам компонент не хранит `visible`; нажатие по триггеру / маске /
> кнопке отмены лишь порождает события. Панель всплывает по центру с фиксированным
> позиционированием (без измерения popper), маска и панель перехватывают прокрутку через
> catchTouchMove. Навигация по годам и месяцам / переключение видов (день → месяц → год) /
> выбор полупериода в range — внутреннее состояние компонента, наружу не открывается.
> При mode=date значение выдаётся сразу при выборе даты; для datetime требуется кнопка
> подтверждения (объединение компонентов времени на панели).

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
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">Ноябрь 2026</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">Вс</span>
          <span class="lh-date-picker-panel__weekday">Пн</span>
          <span class="lh-date-picker-panel__weekday">Вт</span>
          <span class="lh-date-picker-panel__weekday">Ср</span>
          <span class="lh-date-picker-panel__weekday">Чт</span>
          <span class="lh-date-picker-panel__weekday">Пт</span>
          <span class="lh-date-picker-panel__weekday">Сб</span>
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
          <span class="lh-date-picker-panel__btn">Отмена</span>
          <span class="lh-date-picker-panel__btn">ОК</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Выберите дату"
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

## Выбор диапазона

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

Значение для range имеет форму `2026-11-01 ~ 2026-11-05`; первое нажатие включает подсветку
полупериода, второе нажатие после нормализации (start ≤ end) выдаёт значение.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Показывать ли панель (управляемое) | boolean | `false` |
| value | Привязанное значение (строка, отформатированная согласно format; для range — `start ~ end`) | string | — |
| mode | Режим выбора (date / datetime / month / year / range) | string | `date` |
| size | Размер (small / medium / large) | string | `medium` |
| disabled | Отключено | boolean | `false` |
| clearable | Можно очистить | boolean | `false` |
| placeholder | Текст плейсхолдера (без передачи берётся из языкового пакета «Выберите дату») | string | — |
| format | Строка форматирования (токены yyyy / MM / dd / HH / mm / ss; без передачи выводится из mode) | string | — |
| first-day-of-week | Первый день недели (0=воскресенье … 6=суббота) | number | `0` |
| min-date | Нижний предел выбора (в том же формате, что и value) | string | — |
| max-date | Верхний предел выбора (в том же формате, что и value) | string | — |
| z-index | Уровень слоя (без настройки берётся из глобальной конфигурации) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение значения (выбор даты / очистка) | `{ value }` |
| onConfirm | Нажатие кнопки подтверждения | `{ value }` |
| onClear | Нажатие кнопки очистки | — |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие (маска / отмена) | `{ reason }` (maskClick / cancel) |
