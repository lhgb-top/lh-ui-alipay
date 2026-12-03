# Упоминания

Поле ввода упоминаний @: ввод @ в конце текста вызывает панель кандидатов, выбор записывает обратно `prefix + label + пробел` (предоставляют и TDesign, и Ant Design Mini).

> Адаптация на платформе: позиция курсора недоступна для чтения (onInput в MP не содержит курсора), курсором всегда считается конец текста (поддерживается только «срабатывание @ в конце текста», тот же подход, что в ветке MP в uniapp); рекомендуется размещать панель внутри дерева компонентов через инлайн fixed-позиционирование + измерение SelectorQuery + чистую математику popper из share; клавиатурная навигация не подключается (в MP нет событий клавиатуры). Событие update:model-value из wxapp на этой платформе прокидывается как change (дефис + двоеточие нельзя bind в AXML).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Привет, @Чжан Сан " readonly />
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Введите @, чтобы вызвать упоминание"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущий текст (включая @-фрагменты) | string | `''` |
| options | Кандидаты (label записывается в текст, value — машинный идентификатор; могут быть disabled) | array | `[]` |
| prefix | Символ-триггер | string | `@` |
| placeholder | Плейсхолдер | string | `''` |
| disabled | Отключён | boolean | `false` |
| multiline | Многострочность (форма textarea) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Изменение текста | `{ value }` |
| onSelect | Выбор кандидата | `{ option }` |
| onVisibleChange | Видимость панели | `{ visible }` |
