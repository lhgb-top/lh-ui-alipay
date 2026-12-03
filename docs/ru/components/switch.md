# Переключатель

Форма на самописных представлениях (встроенный `<switch>` сложно унифицировать между платформами, поэтому самописная реализация обеспечивает визуальное единообразие со всеми платформами).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-switch checked="{{checked}}" onChange="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## С текстом / состояния

```xml
<lh-switch active-text="Вкл" inactive-text="Выкл"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| checked | Выбранное состояние (контролируемое) | boolean | `false` |
| disabled | Отключён | boolean | `false` |
| loading | Загрузка (нажатие отключено, показывается вращающаяся иконка) | boolean | `false` |
| size | Размер (mini / small / medium / large / x-large) | string | Глобальная конфигурация или `medium` |
| active-text | Текст включённого состояния | string | — |
| inactive-text | Текст выключенного состояния | string | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Переключение | `{ checked }` |
