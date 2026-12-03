# Дерево

Дерево, управляемое данными: развёртка / выбор / отметки полностью управляются множествами ключей (`expanded-keys` / `selected-keys` / `checked-keys`), каскад отметок (потомки + восходящий обход предков) реализован чистыми функциями share core.

> Регистрация на устройстве: стрелка развёртки — символ ▸ + вращающий класс `--expanded`; checkbox — элемент на чистом CSS (псевдоэлемент `::after` у `__checkbox` рисует галочку / поперечную черту полуотмеченного состояния). Ленивая загрузка (колбэк load), виртуальная прокрутка и клавиатурная навигация на устройстве не поддерживаются (properties не могут передавать функции / клавиатурных событий нет); для длинных списков используется `max-height` + scroll-view.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Отдел A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Группа разработки</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">Фронтенд</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">Бэкенд</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: 'Отдел A',
        children: [
          { key: '1-1', label: 'Группа разработки', children: [{ key: '1-1-1', label: 'Фронтенд' }] },
          { key: '1-2', label: 'Группа продукта' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

Нажатие на тело узла одновременно разворачивает его и выбирает (`expand-on-click-node` управляет частью развёртки, по умолчанию true); нажатие на стрелку только переключает развёртку. В управляемом режиме передавайте массивы `expanded-keys` / `selected-keys` / `checked-keys`, иначе используется внутреннее состояние компонента (`default-*` — начальные значения).

## Отметки и независимость потомок-родитель

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

По умолчанию потомки и родители связаны (полуотмеченное состояние рисуется поперечной чертой через CSS-псевдоэлемент); при `check-strictly` каждый элемент независим и имеет два состояния.

## Контейнер прокрутки

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

При установке `max-height` рендерится вертикальный scroll-view, берущий на себя длинные списки.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Данные дерева (key / label / children / disabled / isLeaf?; при отсутствии isLeaf листовое состояние выводится по наличию children) | array | `[]` |
| show-checkbox | Показывать ли checkbox | boolean | `false` |
| multiple | Множественный выбор (при false выбор взаимоисключающий) | boolean | `false` |
| expand-on-click-node | Разворачивать ли дерево при нажатии на тело узла | boolean | `true` |
| default-expanded-keys | Начальные ключи развёртки (неуправляемые) | array | `[]` |
| expanded-keys | Ключи развёртки (передача массива — управляемый режим) | array | — |
| default-selected-keys | Начальные ключи выбора | array | `[]` |
| selected-keys | Ключи выбора (передача массива — управляемый режим) | array | — |
| default-checked-keys | Начальные ключи отметок | array | `[]` |
| checked-keys | Ключи отметок (передача массива — управляемый режим) | array | — |
| check-strictly | Независимость отметок потомок-родитель | boolean | `false` |
| disabled | Отключение всего дерева | boolean | `false` |
| max-height | Максимальная высота контейнера (число дополняется px; при установке включает scroll-view) | number / string | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onExpand | Переключение развёртки | `{ key, expanded, expandedKeys }` |
| onSelect | Переключение выбора | `{ key, node, selectedKeys }` |
| onCheck | Переключение отметки | `{ key, node, checkedKeys }` |
