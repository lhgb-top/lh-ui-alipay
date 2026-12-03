# Уведомление

Глобальное отображение уведомлений-напоминаний. Этот компонент — **одно уведомление**, управляемое visible (служба точки монтирования на платформе не предусмотрена); стек формируется внешним рендерингом нескольких lh-notification.

> Видимость управляемая: кнопка закрытия / автоматическое закрытие по истечении (`duration`) только генерируют событие `close`, фактическое скрытие решает внешний слой (тот же управляемый подход, что у alert / dialog). `duration=0` — без автоматического закрытия. Контейнер позиции фиксируется по четырём углам (направление прилегания определяют isTopPosition / isRightPosition из share). Роль доступности: warning / danger → alert, info / success → status (поддержка озвучивания в Alipay проверяется на реальном устройстве).

<div class="sim-frame">
  <div class="lh-notification lh-notification--top-right" style="position: absolute; top: 12px; right: 12px; left: auto; bottom: auto;">
    <div class="lh-notification__item lh-notification__item--info" aria-role="status">
      <span class="lh-notification__icon lh-iconfont lh-iconfont--info"></span>
      <div class="lh-notification__body">
        <div class="lh-notification__title">Системное уведомление</div>
        <div class="lh-notification__content">Это обычное информационное сообщение</div>
      </div>
      <span class="lh-notification__close lh-iconfont lh-iconfont--close"></span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button type="primary" data-type="info" onClick="open">Обычное уведомление</lh-button>

<lh-notification
  visible="{{visible}}"
  type="{{type}}"
  title="{{title}}"
  message="{{message}}"
  position="{{position}}"
  onClose="onClose"
></lh-notification>
```

```ts
Page({
  data: {
    visible: false,
    type: 'info',
    title: 'Системное уведомление',
    message: 'Это обычное информационное сообщение',
    position: 'top-right',
  },
  open(e) {
    const { type, position } = e.currentTarget.dataset
    this.setData({ visible: true, type, position })
  },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Видимость (управляемая) | boolean | `false` |
| type | Семантический тип (info / success / warning / danger) | string | `info` |
| title | Заголовок | string | — |
| message | Текст содержимого | string | — |
| duration | Миллисекунды до автоматического закрытия (0 — без автоматического закрытия) | number | `4500` |
| position | Позиция появления (top-left / top-right / bottom-left / bottom-right) | string | `top-right` |
| show-close | Показывать кнопку закрытия | boolean | `true` |
| stack | Очередь стека (непустой массив включает режим нескольких карточек: в одном контейнере рендерится несколько карточек, смещение идёт по цепочке измерений; в detail событий close / click добавляется index) | array | `[]` |
| z-index | Уровень слоя (если не задан — глобальная конфигурация) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClose | Закрытие (нажатие кнопки закрытия / истечение автоматического закрытия) | `{ reason }` (closeClick / timeout) |
| onClick | Клик по карточке | — |
