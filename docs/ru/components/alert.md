# Предупреждение

Для отображения важных предупреждающих сообщений на странице. Семантическая иконка рендерится глифом iconfont (в мини-программах не поддерживается svg).

> `visible` — управляемый prop: нажатие по кнопке закрытия только генерирует событие `close`, скрывать или нет, решает внешний слой (та же управляемая семантика, что у dialog).

<div class="sim-frame">
  <div class="lh-alert lh-alert--info" style="margin-bottom: 12px;">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--info"></span>
    <div class="lh-alert__content">
      <div class="lh-alert__title">Заголовок информационного сообщения</div>
      <div class="lh-alert__description">Это описание</div>
    </div>
  </div>
  <div class="lh-alert lh-alert--success lh-alert--plain" style="margin-bottom: 12px;">
    <div class="lh-alert__content"><div class="lh-alert__title">Простой стиль</div></div>
  </div>
  <div class="lh-alert lh-alert--warning">
    <span class="lh-alert__icon lh-iconfont lh-iconfont--warning"></span>
    <div class="lh-alert__content"><div class="lh-alert__title">Закрываемое</div></div>
    <span class="lh-alert__close lh-iconfont lh-iconfont--close"></span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-alert type="success" title="Успех" description="Описание" show-icon></lh-alert>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Показывать ли (управляемое) | boolean | `true` |
| type | Семантический тип (info / success / warning / danger) | string | `info` |
| title | Заголовок | string | — |
| description | Описание (также можно задать через слот по умолчанию) | string | — |
| closable | Можно ли закрыть | boolean | `false` |
| show-icon | Показывать семантическую иконку | boolean | `false` |
| plain | Светлый простой стиль | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Описание (на выбор с prop description) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClose | Нажатие по кнопке закрытия | — |
