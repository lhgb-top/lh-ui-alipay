# Карусель

Горизонтальная карусель: обёртка над нативным `swiper` (жесты не пишутся вручную), отображение autoplay / interval / circular + единый обратный вызов change, самостоятельно отрисовываемые dots (bottom — в потоке документа / overlay — наложение). Математика порядка страниц использует `@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Пейзаж, страница 1
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Платформенные отличия (зарегистрированные)**: в нативном AXML Alipay нет scoped-слотов,
> содержимое страниц задаётся использующей стороной в слоте по умолчанию
> **прямым прописыванием нативного `swiper-item`** (сквозная форма), количество страниц
> передаётся через `count` для самописных dots — в отличие от подхода трёх web-концов
> «несколько дочерних элементов в слоте по умолчанию автоматически считают страницы» и
> подхода uniapp «данные items»; `show-arrow` — форма для web-десктопа, на данном конце не
> рендерится; нативные события swiper проходят через camelCase `onChange`.

## Базовое использование

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Страница 1</view></swiper-item>
  <swiper-item><view class="page">Страница 2</view></swiper-item>
  <swiper-item><view class="page">Страница 3</view></swiper-item>
</lh-carousel>
```

## Автоматическая карусель и без зацикливания

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Страница 1</view></swiper-item>
  <swiper-item><view class="page">Страница 2</view></swiper-item>
  <swiper-item><view class="page">Страница 3</view></swiper-item>
</lh-carousel>
```

## Управляемый режим (model-value)

Событие обратной записи единообразно проходит через `bindChange` (устоявшаяся в данном
репозитории позиция: имя события update:model-value с дефисом и двоеточием нельзя
привязать в AXML в camelCase).

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Номер текущей страницы (управляемый; без передачи работает неуправляемо) | `number` | — |
| count | Количество страниц (для самописных dots; содержимое страниц — прямо прописанные swiper-item в слоте по умолчанию) | `number` | `0` |
| autoplay | Интервал автоперелистывания, мс (0 / без передачи = без автоперелистывания) | `number` | `0` |
| loop | Зацикливание (отображается в circular swiper) | `boolean` | `true` |
| indicator | Форма индикатора | `"dots" \| "none"` | `'dots'` |
| indicator-position | Положение индикатора | `"bottom" \| "overlay"` | `'bottom'` |
| height | Высота, px | `number` | `200` |
| show-arrow | Стрелки влево/вправо для web-десктопа (на данном конце не рендерится, позиция в контракте лишь сохранена) | `boolean` | `false` |
| disabled | Отключено (серое отображение и остановка автоперелистывания) | `boolean` | `false` |
| aria-label | Имя доступности (без передачи озвучивается номер страницы) | `string` | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| change | Переключение страницы (autoplay / жест / программный current — единый выход) | `{ value }` |
| input | Обратная запись номера страницы в управляемом режиме (срабатывает вместе с change при переданном model-value) | `{ value }` |

## Slots

| Слот | Описание |
| --- | --- |
| default (по умолчанию) | Содержимое страниц карусели: прямое прописывание нативного `swiper-item`, по одному элементу на страницу |

## Доступность

- Корневой элемент `aria-role="region"` + `aria-roledescription="carousel"`, доступное
  имя берётся из `aria-label` или из текста озвучивания номера страницы; каждая точка dots
  имеет `aria-label="n / total"`
