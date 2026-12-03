# InputNumber (счётчик)

Допускает ввод только стандартных числовых значений; поддерживает кнопки шага, ограничение границ (clamp) и схождение точности.

> Значение управляемое: в обратном вызове onInput встроенного `<input>` выполняется setData с эхо-значением и генерируется событие `input`; чтобы получить полностью управляемое значение, использующая сторона должна записывать value обратно (как в lh-input).
> На устройстве нет стрелок клавиатуры и ускорения при долгом нажатии мыши: шаг срабатывает только кнопками +/− (`controls`);
> при blur значение, выходящее за границы, возвращается в диапазон [min, max]. Клавиатура ввода — `type="digit"` (с десятичной точкой).

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Границы / шаг / точность

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Текущее значение (null означает пустоту, управляемое) | number / null | `null` |
| min | Минимальное значение | number | `-Infinity` |
| max | Максимальное значение | number | `Infinity` |
| step | Шаг | number | `1` |
| precision | Точность числа (знаки после запятой) | number | — |
| size | Размер (small / medium / large) | string | Глобальная конфигурация / `medium` |
| disabled | Отключён | boolean | `false` |
| controls | Показывать кнопки управления +/− | boolean | `true` |
| placeholder | Текст плейсхолдера | string | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение значения (канал v-model) | `{ value }` |
| onChange | Изменение значения (схождение при blur / шаг) | `{ value }` |
| onIncrease / onDecrease | Нажатие кнопки шага | `{ value }` |
| onFocus / onBlur | Фокус / потеря фокуса (blur возвращает значение в границы) | `{ value }` (blur) |
