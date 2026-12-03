# DropdownItem (элемент выпадающего меню)

Самостоятельный элемент выпадающего меню (command / disabled / divided): используется
совместно с контейнером lh-dropdown на основе данных или свободно компонуется.

> Адаптация на устройстве: в wxapp нажатие пробрасывает command контейнеру через parent relations
> (при hideOnClick контейнер закрывается автоматически); контейнер на стороне Alipay — одиночный
> компонент на основе данных items (без регистрационной поверхности relations), а данный компонент —
> независимый декларативный компонент: при нажатии генерируется только click `{ command }`,
> связывание с контейнером остаётся за использующей стороной.

<div class="sim-frame">
  <div class="lh-dropdown__item">Изменить</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">Удалить</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">Поделиться (отключено)</div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">Изменить</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">Удалить</lh-dropdown-item>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| command | Значение-команда (пробрасывается через событие click при нажатии) | string / number | — |
| disabled | Отключено | boolean | `false` |
| divided | Показывать разделительную линию | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Нажатие (не срабатывает при disabled) | `{ command }` |
