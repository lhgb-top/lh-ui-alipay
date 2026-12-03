# Перенос

Перенос с отметками между двумя панелями: левая панель (источник) и правая панель (назначение), в каждой свой поиск и «выбрать всё»; перенос между панелями осуществляется центральными кнопками по отмеченным элементам.

> Регистрация на устройстве: двухколоночные списки прокручиваются вертикальным scroll-view; отметки — нативный `<checkbox>` (нажатие на всю строку onTap ставит отметку); полуотмеченного состояния у нативного checkbox нет (нет indeterminate), частичный выбор отражается только счётчиком. Клавиатурная навигация на устройстве не реализована — клавиатурных событий нет. Заголовки панелей / тексты пустого состояния по умолчанию берутся из языкового пакета, их можно переопределить через `left-title` / `right-title`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Список 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="Введите текст для поиска" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Яблоко</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Виноград</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Список 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Банан</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Манго</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'Яблоко' },
      { key: 2, label: 'Банан' },
      { key: 3, label: 'Виноград', disabled: true },
      { key: 4, label: 'Манго' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

При передаче массива в `value` значение становится управляемым (эквивалент modelValue на других платформах) — событие `input` должно записываться обратно внешним слоем; без `value` используется внутреннее состояние компонента. Отметки — лишь черновик: перенос и генерация `input` / `change` происходят при нажатии центральных кнопок (`direction` — `left-to-right` / `right-to-left`).

## Пользовательские заголовки панелей и отключение

```xml
<lh-transfer data="{{transferData}}" left-title="Невыбранные фрукты" right-title="Выбранные фрукты"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Множество ключей исходной (левой) области; при передаче массива — управляемое, иначе внутреннее состояние | array | — |
| data | Полный набор данных (распределяется по сторонам по key; элемент может быть disabled) | array | `[]` |
| left-title | Заголовок левой панели (если не передан — из языкового пакета) | string | Языковой пакет `transfer.sourceTitle` |
| right-title | Заголовок правой панели (если не передан — из языкового пакета) | string | Языковой пакет `transfer.targetTitle` |
| disabled | Отключён | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Синхронизация значения (семантика v-model; в управляемом режиме требует обратной записи value) | `{ value }` |
| onChange | Срабатывает после переноса | `{ value, direction }` |
