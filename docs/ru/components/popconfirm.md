# Popconfirm (всплывающее подтверждение)

Лёгкое подтверждение, не прерывающее поток действий, как это делает dialog. Кнопки действий переиспользуют lh-button (share styles управляет только раскладкой `__actions`).

> Адаптация на устройстве: позиционирование — предустановленные классы placement (чистый CSS); триггер hover и задержки игнорируются.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">Удалить</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">Удалить эту запись?</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">Подумать ещё</button>
        <button class="lh-button lh-button--primary lh-button--small">Удалить</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="Удалить эту запись?"
  confirm-text="Удалить"
  cancel-text="Подумать ещё"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">Удалить</lh-button>
</lh-popconfirm>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Отображение (управляемое) | boolean | `false` |
| type | Тип тональности (warning / info / danger / success) | string | `warning` |
| title | Заголовок | string | — |
| confirm-text | Текст кнопки подтверждения (если не задан, берётся из locale) | string | locale |
| cancel-text | Текст кнопки отмены (если не задан, берётся из locale) | string | locale |
| confirm-button-type | Тип кнопки подтверждения (primary / default …) | string | `primary` |
| placement | Положение | string | `top` |
| trigger | Способ срабатывания (на устройстве действует только click) | string | `click` |
| disabled | Отключён | boolean | `false` |
| show-icon | Показывать значок тональности | boolean | `true` |
| popper-class | Пользовательский class всплывающего слоя | string | `''` |
| show-after | Задержка отображения в мс (на устройстве упрощено до немедленного срабатывания, сохранено по контракту) | number | — |
| hide-after | Задержка скрытия в мс (на устройстве упрощено до немедленного срабатывания, сохранено по контракту) | number | — |
| z-index | Уровень (если не задан, берётся из глобальной конфигурации) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onConfirm | Подтверждение | — |
| onCancel | Отмена | — |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие | `{ reason }` |
