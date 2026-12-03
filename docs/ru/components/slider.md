# Ползунок

Выбор значения перетаскиванием в заданном числовом диапазоне; поддерживаются метки, интервальный режим (двойной ползунок) и отключение.

> value контролируется извне: во время перетаскивания генерируется событие `input`, при
> отпускании — событие `change`; для полного контроля значение нужно записывать обратно
> (как и в lh-input).
> На платформе нет клавиатуры и мыши: перетаскивание обрабатывается через touch-события,
> onTouchStart кэширует boundingClientRect дорожки (createSelectorQuery), move вычисляет
> процент из кэша. catchTouchMove перехватывает прокрутку страницы.
> Вертикальный режим (vertical) на платформе не поддерживается.

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Интервальный режим

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Текущее значение (в режиме range — [начало, конец]; null сводится к min) | number / [number, number] | `null` |
| min | Минимальное значение | number | `0` |
| max | Максимальное значение | number | `100` |
| step | Шаг | number | `1` |
| disabled | Отключён ли | boolean | `false` |
| range | Интервальный режим (двойной ползунок) | boolean | `false` |
| show-input | Показывать ли текущее значение справа | boolean | `false` |
| size | Размер (small / medium / large) | string | Глобальная конфигурация / `medium` |
| marks | Метки ({ значение: текст }) | object | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение значения во время перетаскивания (канал v-model) | `{ value }` |
| onChange | Подтверждение значения при отпускании | `{ value }` |
