# Статистика

Структура заголовок + префикс / значение / суффикс числового показателя; точность и разделение разрядов предвычисляются в logic-слое в строку (шаблон этого не умеет).

> Различия на платформе: `aria-live="polite"` — объявление изменения значения на view
> мини-программы не измерялось, не записывается; сверхбольшие числа передаются строкой
> (`value` в виде string не проходит через Number-преобразование, без потери точности).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">Продажи за месяц</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">Баланс счёта</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">юан</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-statistic title="Продажи за месяц" value="{{92860}}"></lh-statistic>
```

## Точность и разделение разрядов

```xml
<lh-statistic title="Средний чек" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="Без группировки" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` очищается функцией share `safePrecision` до [0, 100]; пустой `separator` означает отсутствие группировки.

## Префикс / суффикс

```xml
<lh-statistic title="Баланс счёта" value="{{8888}}" prefix="¥" suffix="юан"></lh-statistic>
```

## Сверхбольшие числа

```xml
<lh-statistic title="Оценка числа звёзд" value="100000000000000000000"></lh-statistic>
```

Строковое value проходит по строковому пути форматирования share, без потери точности.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (строка над значением) | string | `''` |
| value | Статистическое значение (number или строка из цифр; строка несёт сверхбольшие числа) | string / number | `0` |
| precision | Количество знаков после запятой (очищается до [0, 100]) | number | `0` |
| separator | Разделитель разрядов (пустая строка — без группировки) | string | `,` |
| prefix | Префикс (например, символ валюты ¥) | string | `''` |
| suffix | Суффикс (например, единица измерения юан) | string | `''` |

## Events

Компонент является чисто презентационным, выходных событий нет.
