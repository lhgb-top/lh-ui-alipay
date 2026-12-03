# Выбор времени

Компонент выбора времени. Значение — строка времени, отформатированная по format (например `09:30:00`); двустороннее преобразование идёт через parseTime / formatTime из share.

> Видимость управляемая: компонент не хранит `visible` — нажатие на триггер / маска / отмена только генерируют события. На устройстве нет нативной семантики колёсного выбора: колонки времени представлены списком с нажатием — нажатие на элемент колонки немедленно генерирует `change`, а `confirm` отправляет итоговое значение; количество колонок определяется токенами HH / mm / ss, присутствующими в format. isRange из share (выбор диапазона времени) и контракт функций-колбэков блокировки на устройстве не предоставляются; диапазонный выбор реализуется комбинацией двух time-picker.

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
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Час</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Мин</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Сек</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>Отмена</span>
          <span>ОК</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Выберите время"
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

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Показывать ли панель (управляемый) | boolean | `false` |
| value | Привязанное значение (строка времени, отформатированная по format) | string | — |
| format | Строка форматирования (токены HH / mm / ss в ней определяют колонки панели) | string | `HH:mm:ss` |
| size | Размер (small / medium / large) | string | `medium` |
| disabled | Отключён | boolean | `false` |
| clearable | Очищаемый | boolean | `false` |
| placeholder | Плейсхолдер (если не передан, берётся из языкового пакета «Выберите время») | string | — |
| hour-step | Шаг часов | number | `1` |
| minute-step | Шаг минут | number | `1` |
| second-step | Шаг секунд | number | `1` |
| z-index | Уровень слоя (при отсутствии — глобальная конфигурация) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Нажатие на элемент колонки (мгновенный выбор) / очистка | `{ value }` |
| onConfirm | Нажатие кнопки подтверждения (текущий выбор в панели) | `{ value }` |
| onClear | Нажатие кнопки очистки | — |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие (маска / отмена) | `{ reason }` (maskClick / cancel) |
