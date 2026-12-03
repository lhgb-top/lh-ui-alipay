# Индексная панель

Индексная панель в стиле адресной книги: буквенный указатель справа + позиционирование на якоря групп. Вычисление активного индекса для scroll-spy (`resolveActiveIndex`) и обработка касаний (`hitIndexBar`) полностью используют чистую логику из `@lh-ui/share/lib/core/index-bar/logic`. Носителем прокрутки на этой платформе является собственный scroll-view компонента (позиционирование на якорь через `scroll-into-view` + scroll-spy на `onScroll`; измерение якорей через createSelectorQuery в области видимости компонента).

> **Платформенные отличия (зарегистрировано)**: события на этой платформе в camelCase (onScroll / onSelect / onTap), позиционирование на якорь единообразно через scroll-into-view, измерение якорей через createSelectorQuery (область видимости компонента); на трёх web-платформах — DOM scrollTo; для wxapp см. его документацию.

## Базовое использование

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Пользовательский цвет выделения

```xml
<lh-index-bar index-list="{{['А', 'Б', 'В']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="А"><lh-index-bar-item>А-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="Б"><lh-index-bar-item>Б-1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="В"><lh-index-bar-item>В-1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index-list | Массив элементов указателя (если не передан, по умолчанию A-Z из 26 пунктов; пустой массив — боковая панель не рендерится) | `string[] \| null` | A-Z |
| sticky | Прилипание заголовка группы-якоря (зарегистрировано: на этой платформе сохраняется CSS-подход) | `boolean` | `true` |
| sticky-offset-top | Отступ прилипания в px (для резерва места под навигационную панель) | `number` | `0` |
| highlight-color | Цвет выделения активного индекса (если не передан, берётся токен indexBar.highlightColor) | `string` | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| select | Клик / касание элемента бокового указателя | `{ index: string }` |

## Slots

| Слот | Описание | Данные |
| --- | --- | --- |
| default | Содержимое групп (пара lh-index-bar-group / lh-index-bar-item) | — |
| item | Кастомный рендер элемента указателя | `index` |

## LhIndexBarGroup Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Ключ индекса группы (выравнивается с элементом indexList, обязателен) | `string` | — |

## LhIndexBarItem Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| disabled | Отключён (пониженная контрастность) | `boolean` | `false` |

## Доступность

Корневой узел `aria-role="navigation"` + `aria-label="Индексная панель"`.
