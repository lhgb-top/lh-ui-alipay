# Шаги

Навигационная панель, направляющая пользователя по выполнению задачи в рамках процесса. Данные шагов идут через проп `items` (управление данными вместо дочерних компонентов-слотов); соединительная линия рисуется псевдоэлементом стилей share, последний элемент скрывается классом `--line-last`.

> Последний элемент строки при горизонтальном переносе определяется по оценке одинаковой
> высоты (на платформе нет DOM-измерений), вертикальный режим не переносится.
> Правило иконок: пользовательский icon > галочка finish (✓) > крестик error (✕) >
> порядковый номер.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish lh-steps__item--line-last">
      <div class="lh-steps__head"><span class="lh-steps__icon lh-iconfont lh-iconfont--check"></span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Заполнить базовую информацию</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><span class="lh-steps__icon">2</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Загрузить документы</span></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><span class="lh-steps__icon">3</span></div>
      <div class="lh-steps__main"><span class="lh-steps__title">Ожидание проверки</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-steps
  current="{{current}}"
  items="{{items}}"
  clickable
  onInput="onStepInput"
></lh-steps>
```

```ts
Page({
  data: {
    current: 1,
    items: [
      { title: 'Шаг 1', description: 'Заполнить базовую информацию' },
      { title: 'Шаг 2', description: 'Загрузить документы' },
      { title: 'Шаг 3', description: 'Ожидание проверки' },
      { title: 'Шаг 4', description: 'Завершение подключения' },
    ],
  },
  onStepInput(e) { this.setData({ current: e.detail.value }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| current | Индекс текущего шага (с 0) | number | `0` |
| direction | Направление (horizontal / vertical) | string | `horizontal` |
| clickable | Можно ли перемещаться по шагам нажатием | boolean | `false` |
| status | Состояние, перекрывающее все шаги (если не передано, выводится из current) | string (wait / process / finish / error) | — |
| items | Данные шагов (title / description / icon) | array | `[]` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Нажатие на навигабельный шаг (канал current) | `{ value }` |
| onChange | Нажатие на навигабельный шаг | `{ index }` |
