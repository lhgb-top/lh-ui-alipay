# Tooltip (подсказка)

Лёгкое текстовое всплывающее сообщение; содержимое идёт через prop `content`. Видимость полностью управляемая.

> Адаптация на устройстве: позиционирование — предустановленный класс placement (чистый CSS); запуск по наведению и showDelay/hideDelay — семантика мыши, на устройстве игнорируются.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Нажмите, чтобы показать подсказку</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">Это текстовая подсказка</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tooltip visible="{{visible}}" content="Это текстовая подсказка" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Нажмите, чтобы показать подсказку</lh-button>
</lh-tooltip>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Отображение (управляемый) | boolean | `false` |
| content | Текстовое содержимое | string | — |
| placement | Положение (top / bottom / left / right и -start/-end) | string | `top` |
| trigger | Способ запуска (на устройстве действует только click) | string | `click` |
| effect | Тема (dark / light) | string | `dark` |
| max-width | Максимальная ширина | number / string | — |
| show-delay | Задержка показа в мс (на устройстве упрощено до немедленного срабатывания, контракт сохранён) | number | — |
| hide-delay | Задержка скрытия в мс (на устройстве упрощено до немедленного срабатывания, контракт сохранён) | number | — |
| disabled | Отключён | boolean | `false` |
| z-index | Уровень слоя (при отсутствии — глобальная конфигурация) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер (содержимое идёт через prop content) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие | — |
