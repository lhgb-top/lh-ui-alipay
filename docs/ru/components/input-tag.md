# Ввод тегов

Ввод тегов строкой тегов + инлайн полем ввода (предоставляют и TDesign, и Vant).

> Адаптация на платформе: enter проходит через кнопку завершения программной клавиатуры (onConfirm), comma / space определяются по последнему символу введённого значения (в MP нет событий клавиатуры); клавиатурная навигация и удаление последнего тега через backspace не подключаются. Событие update:model-value из wxapp на этой платформе прокидывается как change (дефис + двоеточие нельзя bind в AXML).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Китайский стиль</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Тушь</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="Введите и нажмите «Готово»" readonly />
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Введите и нажмите «Готово»"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущие теги (управляемое: при непустом значении синхронно зеркалируется) | string[] | `[]` |
| trigger | Клавиша отправки (enter / comma / space) | string | `enter` |
| placeholder | Плейсхолдер | string | `''` |
| max | Максимум тегов (неположительное число — без ограничений) | number | `0` |
| allow-duplicate | Разрешить повторяющиеся теги | boolean | `false` |
| readonly | Только чтение (не рендерит поле ввода и кнопку закрытия) | boolean | `false` |
| disabled | Отключён | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение тегов | `{ value }` |
| onAdd | Добавление тега | `{ tag }` |
| onRemove | Удаление тега | `{ tag }` |
