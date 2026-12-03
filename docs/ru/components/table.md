# Таблица

Таблица, управляемая данными: конфигурация столбцов `columns` + данные строк `data`; разметка сетки заголовка, строки после сортировки и фильтрации, а также виртуальные срезы — всё предвычисляется на уровне logic и передаётся через setData.

> Регистрация на устройстве: `:nth-child(even)` полосатой строки переписывается в модификатор `--even` на этапе санитизации стилей share (ACSS не поддерживает `:nth-*`), определение чётности предвычисляется на устройстве и добавляется классом. Функциональные props `sorter` / `formatter` / `filterMethod` на устройстве не поддерживаются (properties мини-программы не могут передавать функции): сортировка всегда идёт числовым / строковым сравлением, фильтрация — по точному совпадению prop, ячейка неизменно рендерит текст `String(value)`; перетаскивание ширины столбцов и клавиатурная семантика на устройстве отсутствуют. Sticky-смещение фиксированных столбцов предвычисляется по истинному источнику share; фактическое прилипание сверяйте в Developer Tools.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">Имя</div>
        <div class="lh-table__cell lh-table__cell--center">Возраст</div>
        <div class="lh-table__cell">Город</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Чжан Сан</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">Ханчжоу</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Ли Сы</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">Шанхай</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Ван У</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">Шэньчжэнь</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Имя', width: 100 },
      { prop: 'age', label: 'Возраст', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: 'Город', width: 120 },
    ],
    rows: [
      { id: 1, name: 'Чжан Сан', age: 28, city: 'Ханчжоу' },
      { id: 2, name: 'Ли Сы', age: 34, city: 'Шанхай' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

Горизонтальную прокрутку берёт на себя внешний scroll-view; числовая ширина столбцов задаётся в px, и если все значения сводимы к px, внутренний слой растягивается на суммарную ширину.

## Полосатость и рамки

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## Сортировка и фильтрация

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

При нажатии на сортировку цикл `asc → desc → сброс`; панель фильтрации открывается триггером в заголовке (позиция измеряется через `createSelectorQuery`, при неудаче — откат под строкой заголовка); кнопки «Применить» / «Сбросить» записывают значения фильтра и генерируют `filterChange`. При управляемом значении фильтра передавайте объект `filtered-values` (индексируется по prop).

```ts
{
  prop: 'city',
  label: 'Город',
  filters: [
    { text: 'Ханчжоу', value: 'Ханчжоу' },
    { text: 'Шанхай', value: 'Шанхай' },
  ],
}
```

## Фиксированные столбцы и прокрутка

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

Для листовых столбцов с `fixed: 'left' / 'right'` предвычисляется sticky-смещение; установка `height` включает виртуальную прокрутку (высота строки — `row-height`), `max-height` ограничивает только высоту прокрутки.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Данные строк | array | `[]` |
| columns | Конфигурация столбцов (наличие children задаёт многоуровневый заголовок) | array | `[]` |
| height | Фиксированная высота (при установке включает виртуальную прокрутку) | number / string | — |
| max-height | Максимальная высота (прокрутка при превышении) | number / string | — |
| row-height | Высота строки (единица окна виртуальной прокрутки) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | Полосатость (предвычисляемый класс --even) | boolean | `false` |
| border | Рамки | boolean | `false` |
| size | Размер (default / small / large) | string | `default` |
| row-key | Поле ключа строки (откат к индексу строки при отсутствии) | string | `id` |
| default-sort-prop | Начальное поле сортировки | string | — |
| default-sort-order | Начальное направление сортировки (asc / desc) | string | — |
| default-filtered-values | Начальные значения фильтра (индексируются по prop) | object | `{}` |
| filtered-values | Управляемые значения фильтра (передача объекта делает значение управляемым) | object | — |

## Конфигурация столбцов (элемент columns)

| Поле | Описание | Тип |
| --- | --- | --- |
| prop | Имя поля данных | string |
| label | Заголовок столбца | string |
| width | Ширина столбца (число — px) | number / string |
| align | Выравнивание (left / center / right) | string |
| fixed | Фиксированный столбец (left / right; требует width) | string |
| sortable | Сортируемый | boolean |
| filters | Параметры фильтрации столбца (только листовые столбцы; text / value) | array |
| filter-multiple | Множественный выбор в панели фильтрации (по умолчанию true) | boolean |
| children | Дочерние столбцы (наличие задаёт многоуровневый заголовок) | array |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onSortChange | Переключение сортировки | `{ prop, order }` (пустой order означает отмену сортировки) |
| onFilterChange | Применение / сброс фильтрации | `{ prop, values }` |
| onRowClick | Нажатие на строку | `{ row, rowIndex }` |
