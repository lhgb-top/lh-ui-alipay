# Текст

Текстовый компонент с типографическими уровнями / семантическими цветами / булевыми модификаторами / усечением / копированием (аналоги есть в Ant Design Mini / Vant / TDesign).

> Адаптация на устройстве: view не умеет рендерить текстовое оформление, поэтому модификатор underline применяется через инлайновый стиль уровня logic к узлу содержимого `<text>`; содержимое для copyable берётся из `copy-text` (в MP невозможно определить текст слота), копирование идёт через `my.setClipboard`, после успеха текст кратко заменяется на «Скопировано».

<div class="sim-frame">
  <div class="lh-text lh-text--h1">Заголовочный текст уровня h1</div>
  <div class="lh-text lh-text--h2">Заголовочный текст уровня h2</div>
  <div class="lh-text lh-text--p">Основной текст (уровень p).</div>
  <div class="lh-text lh-text--caption">Поясняющий текст (уровень caption).</div>
  <div class="lh-text lh-text--secondary">Второстепенный текст</div>
  <div class="lh-text lh-text--success">Текст успеха</div>
  <div class="lh-text lh-text--warning">Текст предупреждения</div>
  <div class="lh-text lh-text--danger">Текст опасности</div>
  <div class="lh-text lh-text--strong">Полужирный текст</div>
  <div class="lh-text lh-text--underline">Подчёркнутый текст</div>
  <div class="lh-text lh-text--mark">Отмеченный текст</div>
  <div class="lh-text lh-text--code">const token = 'lh'</div>
  <div class="lh-text lh-text--disabled">Отключённый текст</div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-text level="h2" type="danger">Заголовочный текст</lh-text>
<lh-text ellipsis="{{true}}">Однострочное усечение текста……</lh-text>
<lh-text copyable copy-text="Содержимое для копирования" onCopy="onCopy">Копируемый текст</lh-text>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| level | Типографический уровень (h1~h6 / p / caption) | string | `p` |
| type | Семантический цвет (default / secondary / success / warning / danger) | string | `default` |
| strong | Полужирный | boolean | `false` |
| italic | Курсив | boolean | `false` |
| underline | Подчёркивание | boolean | `false` |
| mark | Подсветка-отметка | boolean | `false` |
| code | Оформление кода | boolean | `false` |
| ellipsis | Усечении: true — одна строка, число — количество строк | boolean / number | `false` |
| copyable | Копируемый (copy-text как источник содержимого) | boolean | `false` |
| copy-label | Текст кнопки копирования | string | `复制` |
| copy-text | Содержимое копирования (единственный надёжный источник на устройстве) | string | `''` |
| disabled | Отключён (кнопка копирования не рендерится) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onCopy | Копирование выполнено | `{ text }` |
