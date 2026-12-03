# Интервал

Единообразные интервалы между компонентами: пресеты сопоставляются с токенами spacing, также поддерживаются пиксельные значения.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">А</button>
    <button class="lh-button lh-button--default lh-button--small">Б</button>
    <button class="lh-button lh-button--default lh-button--small">В</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Вертикальный large</button>
    <button class="lh-button lh-button--default lh-button--small">Вертикальный large</button>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-space size="small">
  <lh-button size="small">Кнопка 1</lh-button>
  <lh-button size="small">Кнопка 2</lh-button>
</lh-space>
```

## Вертикальное направление и пользовательский интервал

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Первый пункт</lh-button>
  <lh-button>Второй пункт</lh-button>
</lh-space>

<!-- Пиксельное число / массив [горизонталь, вертикаль] (литерал AXML передаётся напрямую, без data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| direction | Направление размещения (horizontal / vertical) | string | `horizontal` |
| size | Интервал: `small` / `medium` / `large` / пиксельное число / [горизонталь, вертикаль] | string / number / number[] | `medium` |
| wrap | Перенос строк (только для горизонтального направления) | boolean | `true` |
| alignment | Выравнивание (start / center / end / baseline) | string | `start` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Дочерние элементы контейнера интервалов |
