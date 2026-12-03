# Ссылка

Текстовая ссылка с семантическим цветом и формой подчёркивания (предоставляют и Ant Design Mini, и TDesign).

> Адаптация на платформе: нет навигационной семантики тега a, клик единообразно обрабатывается событием click на стороне бизнес-логики; форма подчёркивания hover на платформе не работает (нет семантики наведения), формы always / none применяются к узлу text через инлайн-стиль из слоя logic.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">Ссылка по умолчанию</div>
    <div class="lh-link lh-link--primary">Основная ссылка</div>
    <div class="lh-link lh-link--success">Ссылка успеха</div>
    <div class="lh-link lh-link--warning">Ссылка предупреждения</div>
    <div class="lh-link lh-link--danger">Ссылка опасности</div>
    <div class="lh-link lh-link--info">Информационная ссылка</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">Постоянное подчёркивание</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">Без подчёркивания</div>
    <div class="lh-link lh-link--primary lh-link--disabled">Отключённая ссылка</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">Подробнее</lh-link>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Семантический тип (default / primary / success / warning / danger / info) | string | `default` |
| underline | Форма подчёркивания (always / hover / none; hover рендерится на платформе как «нет») | string | `hover` |
| disabled | Отключён | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Клик (не срабатывает, когда отключено) | `{}` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Текст ссылки |
| prefix / suffix | Зона для иконок префикса / суффикса |
