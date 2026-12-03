# Выпадающий список

Выпадающий список. Данные пунктов идут через prop `options`; видимость управляемая (prop `visible`, как и у lh-dropdown): нажатие на триггер вызывает `visible-change`, видимость определяется внешним слоем.

> На устройстве нет семантики hover / клавиатуры: цепочка выделения стрелками не реализуется, нажатие на пункт выбирает его сразу. Строка фильтра filterable — внутреннее состояние компонента (очищается после выбора).
> Нет измерения DOM и popper-рантайма: позиционирование панели — предустановка scss (относительное позиционирование предка + абсолютное позиционирование выпадающей панели), перехватывающий слой за её пределами — структурный элемент. Множественный выбор и удалённый поиск на стороне не поддерживаются.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">Шанхай</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">Пекин</div>
        <div class="lh-select__option lh-select__option--selected">Шанхай</div>
        <div class="lh-select__option lh-select__option--disabled">Гуанчжоу</div>
        <div class="lh-select__option">Шэньчжэнь</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="Выберите город"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: 'Пекин', value: 'beijing' },
      { label: 'Шанхай', value: 'shanghai' },
      { label: 'Гуанчжоу', value: 'guangzhou', disabled: true },
      { label: 'Шэньчжэнь', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Текущее значение (одно из options[].value; null / промах считаются невыбранными) | string / number / boolean | `null` |
| options | Данные пунктов (label / value / disabled) | array | `[]` |
| placeholder | Текст плейсхолдера (если не передан, берётся из языкового пакета «Выберите») | string | — |
| disabled | Отключён | boolean | `false` |
| clearable | Можно ли очистить | boolean | `false` |
| filterable | Можно ли фильтровать (ввод в триггере фильтрует по label) | boolean | `false` |
| size | Размер (small / medium / large) | string | Глобальная конфигурация / `medium` |
| visible | Развёрнута ли панель (управляемое) | boolean | `false` |
| popper-class | Пользовательский класс всплывающего слоя | string | — |
| z-index | Уровень (если не задан, берётся из глобальной конфигурации) | number | Глобальная конфигурация |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onChange | Выбор пункта | `{ value, option, index }` |
| onClear | Нажатие кнопки очистки | — |
| onVisibleChange | Изменение видимости | `{ visible }` |
| onClose | Закрытие панели (нажатие на пункт / на маску) | — |
