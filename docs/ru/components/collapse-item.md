# CollapseItem (элемент сворачиваемой панели)

Самостоятельный элемент сворачиваемой панели (заголовок + стрелка + область содержимого), используется совместно с контейнером lh-collapse на данных или свободно компонуется.

> Адаптация на конце: у wxapp развёрнутое состояние спускается контейнером через
> relations (applyCollapseContext), а нажатие поднимается по relations с передачей key,
> и переключением управляет контейнер; контейнер на конце Alipay — это одиночный компонент
> на данных items (без поверхности регистрации relations), поэтому данный компонент
> сделан **самостоятельным декларативным компонентом**: expanded спускается
> использующей стороной напрямую, а нажатие по заголовку порождает toggle { key } и
> передаётся использующей стороне для обратной записи. Переход по высоте не подключается
> (прямое открытие/закрытие через a:if).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Элемент 1 <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Это сворачиваемое содержимое первого элемента.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Элемент 2 (свёрнут) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-collapse-item title="Элемент 1" name="1" expanded="{{expanded}}" onToggle="onToggle">
  Сворачиваемое содержимое
</lh-collapse-item>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (текст отката для слота title) | string | `''` |
| disabled | Отключено (переключение невозможно) | boolean | `false` |
| name | Уникальный ключ (если не передан — откат к порядковому номеру index) | string / number | — |
| expanded | Развёрнутое состояние (управляемое; нажатие по заголовку порождает toggle, обратная запись — за использующей стороной) | boolean | `false` |
| index | Порядковый номер (ключ-откат, если name не передан) | number | `-1` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onToggle | Нажатие по заголовку | `{ key }` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое панели |
| title | Заголовок (откат — проп title) |
