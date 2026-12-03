# Виртуальный список

Виртуальный список фиксированной высоты для больших объёмов данных: рендерятся только элементы видимого диапазона + строки Overscan. Значение scrollTop берётся из detail события onScroll контейнера scroll-view и передаётся в общее ядро share — computeRange (на устройстве нет DOM-слушателей прокрутки).

> Режим фиксированной высоты (по умолчанию): `item-height` — единственный источник высоты элемента.
> Режим динамической высоты (включается при `estimated-item-height > 0`): первый экран рендерится по оценочной высоте, реальные высоты измеряются асинхронно через SelectorQuery и заполняются обратно (share buildVirtualItems / patchMeasuredSize / findVirtualRange).
> items — управляемый данными массив (текст рендерится полем label): на устройстве нет vue-слотов области видимости / рендер-функции #default; пользовательское содержимое элементов можно принимать через слушатель `item-tap` или переопределять стили по классам lh-virtual-list (при включённом addGlobalClass).
> Схема позиционирования: внутри контейнера scroll-view фиксированной высоты располагается phantom-заполнитель (растягивается на полную высоту, создавая полосу прокрутки); окно window смещается через translateY, элементы позиционируются абсолютно (top = относительное смещение).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">Элемент списка 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Элемент списка 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Элемент списка 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Элемент списка 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `Элемент списка ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## Динамическая высота

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

Если высоты элементов различаются, передайте `estimated-item-height` (> 0) — это включит режим динамической высоты: первый экран рендерится по оценочной высоте, затем реальные высоты измеряются через SelectorQuery и заполняются обратно; `item-height` в том же режиме служит значениями по умолчанию для неизмеренных элементов.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Элементы данных (label рендерит текст; при отсутствии key откат к index) | array | `[]` |
| item-height | Высота одного элемента в px (единственный источник высоты в режиме фиксированной высоты; значения по умолчанию в динамическом режиме) | number | `40` |
| estimated-item-height | Оценочная высота элемента в px (> 0 включает режим динамической высоты: первый экран рендерится по оценке, затем измерение заполняется обратно) | number | `0` |
| height | Высота видимой области (число px или строка 'NNpx') | string / number | `300` |
| overscan | Количество строк overscan | number | `2` |
| key-field | Имя поля key | string | `key` |
| label-field | Имя поля label | string | `label` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onScroll | Прокрутка | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | Нажатие на элемент списка | `{ index, item }` |
