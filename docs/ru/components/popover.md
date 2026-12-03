# Popover (всплывающее окно)

Триггер (слот по умолчанию) + всплывающее окно (заголовок / содержимое). Отображение полностью управляемое.

> Адаптация на устройстве: позиционирование — предустановленные классы placement (чистый CSS), без измерения DOM; триггеры hover/focus и задержки относятся к семантике мыши и на устройстве игнорируются.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Нажмите, чтобы показать всплывающее окно</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">Заголовок всплывающего окна</div>
      <div class="lh-popover__content" style="font-size: 13px;">Это содержимое всплывающего окна</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-popover visible="{{visible}}" title="Заголовок всплывающего окна" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Нажмите, чтобы показать всплывающее окно</lh-button>
  <view>Содержимое всплывающего окна (слот по умолчанию)</view>
</lh-popover>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Отображение (управляемое) | boolean | `false` |
| placement | Положение (top / bottom / left / right, а также -start/-end) | string | `top` |
| trigger | Способ срабатывания (на устройстве действует только click) | string | `click` |
| title | Заголовок | string | — |
| width | Ширина | number / string | — |
| disabled | Отключён | boolean | `false` |
| arrow | Показывать стрелку | boolean | `true` |
| popper-class | Пользовательский класс всплывающего слоя | string | — |
| show-after | Задержка отображения в мс (на устройстве упрощено до немедленного срабатывания, сохранено по контракту) | number | — |
| hide-after | Задержка скрытия в мс (на устройстве упрощено до немедленного срабатывания, сохранено по контракту) | number | — |
| z-index | Уровень (если не задан, берётся из глобальной конфигурации) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер и содержимое всплывающего окна (содержимое слота по умолчанию одновременно отрисовывается в двух местах, title имеет приоритет в качестве заголовка) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие | — |
