# Выпадающее меню

Меню на основе данных (prop `items`): управляемое раскрытие по нажатию на триггер,
нажатие на пункт меню генерирует событие `command`.

> Адаптация на устройстве: позиционирование меню — пресет-класс placement (чистый CSS),
> без измерения DOM; перехватывающий слой вне меню — структурный элемент (встроенное
> фиксированное позиционирование), в share нет соответствующего BEM-класса.
> Запуск по hover и задержки showAfter / hideAfter — семантика мыши, на устройстве игнорируются.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Открыть меню</button>
    <div class="lh-dropdown__menu" style="position: absolute; top: 100%; left: 0; min-width: 140px;">
      <div class="lh-dropdown__item">Новый файл</div>
      <div class="lh-dropdown__item">Импорт файла</div>
      <div class="lh-dropdown__item lh-dropdown__item--disabled">Сохранить</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-dropdown
  visible="{{visible}}"
  items="{{items}}"
  onVisibleChange="onVisibleChange"
  onCommand="onCommand"
>
  <lh-button>Открыть меню</lh-button>
</lh-dropdown>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { label: 'Новый файл', command: 'new' },
      { label: 'Импорт файла', command: 'import' },
      { label: 'Сохранить', command: 'save', disabled: true },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onCommand(e) { this.setData({ visible: false }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Отображение (управляемое) | boolean | `false` |
| items | Пункты меню (label / command / disabled / divided) | array | `[]` |
| placement | Позиция всплытия (top / bottom / left / right и -start / -end) | string | `bottom-start` |
| trigger | Способ запуска (на устройстве действует только click) | string | `click` |
| disabled | Триггер отключён | boolean | `false` |
| hide-on-click | Закрывать после нажатия на пункт меню | boolean | `true` |
| max-height | Максимальная высота меню | number / string | — |
| popper-class | Пользовательский класс всплывающего слоя | string | — |
| z-index | Уровень слоя (если не задан — глобальная конфигурация) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onCommand | Нажатие на пункт меню | `{ command, item, index }` |
| onClose | Закрытие | — |
