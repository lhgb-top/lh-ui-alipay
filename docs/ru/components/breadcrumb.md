# Хлебные крошки

Показывают путь к текущей странице и позволяют быстро вернуться на любую предыдущую. Данные пунктов идут через prop `items` (управление данными вместо дочерних компонентов-слотов).

> Переход по ссылке управляется событиями: нажатие по не последнему пункту с `to` генерирует `item-click { index, item, to }`, а `my.navigateTo` выполняет пользователь самостоятельно (компонент не связывается с навигационным API).
> После нажатия по многоточию разворачиваются все пункты (внутреннее состояние expanded, после разворачивания maxItems перестаёт действовать).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Главная</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Управление акциями</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Детали акции</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'Главная', to: '/pages/index/index' },
      { label: 'Управление акциями', to: '/pages/index/index' },
      { label: 'Детали акции' },
    ],
  },
  onItemClick(e) {
    // Ответяют только не последние пункты с to (последний пункт — текущая позиция)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## Свёртывание

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

Правило свёртывания: первый пункт + многоточие + последние `maxItems - 1` пунктов; значение меньше 2 означает отсутствие свёртывания.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Данные пунктов хлебных крошек (label / to) | array | `[]` |
| separator | Символ разделителя | string | `/` |
| max-items | Максимальное число видимых пунктов (меньше 2 — без свёртывания) | number | `0` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onItemClick | Нажатие по не последнему пункту с to | `{ index, item, to }` |
