# Сегментированный переключатель

Группа переключателей минимум из двух сегментов, часто используется для переключения представлений внутри страницы. Пункты поддерживают строковую краткую запись или объектную форму `{ label, value, disabled }`.

> Навигация клавишами-стрелками не реализована, так как на устройстве нет клавиатурных событий. Выделенный ползунок — чистый CSS-переход (модификатор `--checked` из share), шаблон не добавляет элемент ползунка.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">День</div>
    <div class="lh-segmented__option">Неделя</div>
    <div class="lh-segmented__option">Месяц</div>
    <div class="lh-segmented__option">Год</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: 'День', value: 'day' },
      { label: 'Неделя', value: 'week' },
      { label: 'Месяц', value: 'month', disabled: true },
      { label: 'Год', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущее значение (управляемый v-model) | string / number | — |
| options | Пункты (строка или { label, value, disabled }) | array | `[]` |
| disabled | Вся группа отключена | boolean | `false` |
| block | Заполняет контейнер (пункты делят ширину поровну) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение выбранного пункта (канал v-model) | `{ value }` |
| onChange | Изменение выбранного пункта | `{ value }` |
