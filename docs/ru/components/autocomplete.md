# Автодополнение

Поле ввода с фильтрацией подсказок по мере ввода (представлено в Ant Design Mini / TDesign).

> Платформенная адаптация: рекомендуется размещать панель внутри дерева компонентов с инлайн fixed-позиционированием (без root-portal, по прецеденту всплывающих слоёв данного репозитория) + прозрачная маска на странице; позиционирование — измерение SelectorQuery + чистая математика share popper (платформенный принцип из AGENTS, раздел 5.8 (всплывающие слои) для всплывающих слоёв), при неудаче измерения панель остаётся скрытой-заглушкой; после выбора в поле подставляется label, change отправляет value (контракт share). Клавиатурная навигация (подсветка вверх/вниз, Esc, Enter) не реализована: у input в MP нет событий клавиш. Событие wxapp `update:model-value` на данной платформе несётся через change (имя с дефисом и двоеточием нельзя привязать в AXML).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="Введите ключевое слово" readonly />
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Введите ключевое слово"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущее значение (в режиме ввода — строка запроса; после выбора — value варианта) | string | `''` |
| options | Варианты (label для отображения и подстановки в поле ввода, value для отправки; может быть disabled) | array | `[]` |
| case-sensitive | Чувствительность фильтра к регистру | boolean | `false` |
| trim | trim строки запроса перед фильтрацией | boolean | `true` |
| placeholder | Плейсхолдер | string | `''` |
| disabled | Отключено | boolean | `false` |
| open-on-focus | Развёртывание панели подсказок при фокусе | boolean | `true` |
| placement | Сторона появления | string | `bottom` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Запись значения при вводе / выборе | `{ value }` |
| onSelect | Выбор варианта | `{ value, option }` |
| onVisibleChange | Появление/скрытие панели | `{ visible }` |
| onFocus | Фокус поля ввода | `{}` |
