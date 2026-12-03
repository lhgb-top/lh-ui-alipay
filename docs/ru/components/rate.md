# Оценка

Компонент оценки. Звёздный glyph — узел шрифта iconfont, три состояния full / half / empty выражаются BEM-классами цветов share.

> `value` управляемый: после нажатия на звезду срабатывают события `input` / `change`, записываемые внешним слоем.
> Определение половины звезды: при allowHalf по положению точки нажатия относительно центра элемента звезды (измерение прямоугольника узла `.lh-rate__star` через createSelectorQuery) решается целая или половинная звезда; при неудаче измерения откат до целой звезды.
> Тексты texts[] для каждой звезды на стороне не поддерживаются; текст оценки идёт из языкового пакета «{n} звезд», может быть переопределён score-template.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3,5 звезд</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Половина звезды + текст оценки

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Текущая оценка (управляемая) | number | `0` |
| max | Верхний предел количества звёзд | number | `5` |
| allow-half | Разрешить ли половину звезды | boolean | `false` |
| readonly | Только для чтения | boolean | `false` |
| disabled | Отключён | boolean | `false` |
| show-text | Показывать ли текст оценки | boolean | `false` |
| score-template | Шаблон текста оценки (формат «{n} звезд») | string | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение оценки (канал v-model) | `{ value }` |
| onChange | Изменение оценки | `{ value }` |
