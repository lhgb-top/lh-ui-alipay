# Описания

Список для группового показа информации в виде «ключ-значение» (аналог plus / uniapp; ни в одной из трёх библиотек для мини-программ его нет — отличительная возможность данного репозитория).

> Адаптация на конце: `column` — фиксированный проп (в мини-программах нет
> медиа-/контейнерных запросов, адаптивный откат из plus недоступен, по умолчанию 3);
> контрактные поля `direction` / `size` на конце не сохраняются; dl/dt/dd заменены на
> view + BEM-классы из share; построчная вёрстка — инлайновый flex + процентный basis,
> стили сериализуются через styleToString.

<div class="sim-frame">
  <div class="lh-descriptions">
    <div class="lh-descriptions__header">Информация о пользователе</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Имя пользователя</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Телефон</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">138****0001</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.67%;">Место жительства</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.67%;">Ханчжоу</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-descriptions title="Информация о пользователе" border items="{{items}}"></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Имя пользователя', value: 'lhgb' },
      { label: 'Примечание', value: 'Растягивается на столбцы', span: 3 },
    ],
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (заголовок рендерится только при передаче) | string | — |
| column | Количество столбцов в строке (фиксированное значение, без адаптивного отката; некорректное значение откатывается к 1) | number | `3` |
| border | Режим с рамкой | boolean | `false` |
| items | Элементы (label / value / span) | array | `[]` |

## Структура Item

| Поле | Описание | Тип |
| --- | --- | --- |
| label | Метка | string |
| value | Содержимое (number нормализуется в строку) | string / number |
| span | Количество занимаемых столбцов (клампится до column, переносит на новую строку) | number |

## Events

Компонент является чисто демонстрационным, исходящих событий нет.
