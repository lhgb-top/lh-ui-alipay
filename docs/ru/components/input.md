# Поле ввода

Поле ввода с плавающим label (взаимодействие как в Material 3 floating label, поведение выровнено между платформами).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Имя пользователя</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Введите имя пользователя">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Примечание</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Отключённое состояние" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input label="Имя пользователя" placeholder="Введите имя пользователя" value="{{value}}" onInput="onInput"></lh-input>
```

Управляемое использование: в обратном вызове `onInput` записывайте value обратно (семантика совпадает с v-model в vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Позиция label

```xml
<lh-input label="Эл. почта" label-position="top"></lh-input>
<lh-input label="Код подтверждения" label-position="left"></lh-input>
```

Поддерживаются `float` (по умолчанию, плавающий) / `top` / `left` / `right` / `bottom`.

## Подсчёт символов

```xml
<lh-input label="Примечание" maxlength="{{20}}" show-word-limit></lh-input>
```

## Очищаемое / отключённое / пароль

```xml
<lh-input label="Поиск" clearable></lh-input>
<lh-input label="Пароль" password></lh-input>
<lh-input label="Только чтение" value="Не редактируется" disabled></lh-input>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Введённое значение (управляемое) | string | `''` |
| type | Нативный тип input (text/number/idcard/digit) | string | `text` |
| size | Размер (mini / small / medium / large / x-large) | string | Глобальная конфигурация или `medium` |
| label | Текст label | string | — |
| label-position | Позиция label | string | `float` |
| placeholder | Текст плейсхолдера | string | — |
| password | Режим пароля | boolean | `false` |
| disabled | Отключён | boolean | `false` |
| clearable | Очищаемое | boolean | `false` |
| show-word-limit | Показывать подсчёт символов | boolean | `false` |
| maxlength | Максимальная длина (-1 — без ограничений) | number | — |
| minlength | Минимальная длина (для отображения подсчёта) | number | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Ввод | `{ value }` |
| onChange | Изменение значения (то же, что input) | `{ value }` |
| onFocus | Фокус | — |
| onBlur | Потеря фокуса | — |
| onClear | Клик по кнопке очистки | — |
