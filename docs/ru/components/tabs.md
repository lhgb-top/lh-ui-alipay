# Вкладки

Разделяют наборы данных, связанные по контексту, но относящиеся к разным категориям. Данные вкладок идут через prop `items` (управляемые данными, заменяют дочерние компоненты в слотах); содержимое панелей помещается в слот по умолчанию и рендерится по условию активного name.

> Управляемая семантика: переключение вкладок только генерирует события `input` / `tab-change`, а `model-value` записывается обратно внешним слоем. Клавиатурная навигация (стрелки / Home / End / Delete) на устройстве не реализована — клавиатурных событий нет.

<div class="sim-frame">
  <div class="lh-tabs lh-tabs--line">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active">Управление пользователями</div>
      <div class="lh-tabs__tab">Управление конфигурацией</div>
      <div class="lh-tabs__tab">Управление ролями</div>
    </div>
    <div class="lh-tabs__content">Содержимое панели рендерится по условию activeName</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tabs model-value="{{activeName}}" items="{{items}}" onInput="onTabInput">
  <view a:if="{{activeName === 'user'}}">Панель управления пользователями</view>
  <view a:if="{{activeName === 'config'}}">Панель управления конфигурацией</view>
</lh-tabs>
```

```ts
Page({
  data: {
    activeName: 'user',
    items: [
      { name: 'user', label: 'Управление пользователями' },
      { name: 'config', label: 'Управление конфигурацией' },
      { name: 'role', label: 'Управление ролями', disabled: true },
    ],
  },
  onTabInput(e) { this.setData({ activeName: e.detail.value }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | name активной вкладки (управляемый v-model) | string | — |
| items | Данные вкладок (name / label / disabled) | array | `[]` |
| type | Оформление (line — линия / card — карточка) | string | `line` |
| closable | Закрываемость вкладок | boolean | `false` |
| addable | Показывать ли кнопку добавления | boolean | `false` |
| tab-position | Положение вкладок (top / bottom) | string | `top` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое панелей (использующая сторона рендерит по условию активного name самостоятельно) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onInput | Изменение активной вкладки (канал v-model) | `{ value }` |
| onTabChange | Изменение активной вкладки | `{ name }` |
| onTabRemove | Закрытие вкладки | `{ name }` (при закрытии активной вкладки дополнительно генерируются input / tab-change) |
| onTabAdd | Нажатие кнопки добавления | — |
