# Форма

Контейнер формы (lh-form) со сбором данных, валидацией и отправкой + элемент
формы (lh-form-item). В мини-программах нет provide/inject: model / rules /
настройки подписей формы через relations активно передаются каждому form-item,
при этом одноимённые props элемента имеют приоритет.

> Валидация: `validate()` (вызывается через selectComponent) ожидает завершения
> проверки каждого поля, затем собирает объект «поле → текст ошибки» и генерирует
> событие `validate`; пустой объект означает, что все проверки пройдены
> (семантика reject из plus не применяется).
> Сброс: `resetFields()` не изменяет внешнюю model напрямую (контролируемые
> данные принадлежат использующей стороне) — для каждого дочернего узла
> вызывается resetField, а form-item генерирует событие `reset` с initialValue;
> использующая сторона записывает model на его основе.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Имя пользователя</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Введите имя пользователя" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Возраст</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Введите возраст" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">Соглашение</div>
      <div class="lh-form-item__content">Элементы формы размещаются в слоте по умолчанию</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="Имя пользователя" prop="name">
    <lh-input value="{{model.name}}" placeholder="Введите имя пользователя" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="Возраст" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">Проверить</lh-button>
    <lh-button onClick="onReset">Сбросить</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: 'Введите имя пользователя' },
        { min: 2, max: 8, message: 'Длина должна быть от 2 до 8 символов' },
      ],
      age: [{ required: true, message: 'Введите возраст' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // errors — пустой объект, значит все проверки пройдены
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model — контролируемые данные, записывается внешним слоем
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model | Модель данных (значения полей читаются по пути prop) | object | `{}` |
| rules | Правила валидации: { имя поля: LhFormRule[] } | object | — |
| inline | Строчная (inline) вёрстка | boolean | `false` |
| label-position | Расположение подписи (left / right / top / bottom) | string | `right` |
| label-width | Ширина подписи (число — px) | string / number | — |
| show-message | Показывать текст ошибки валидации | boolean | `true` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Список lh-form-item |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onValidate | Валидация завершена | `{ errors }` (поле → текст ошибки; пустой объект — все проверки пройдены) |
| onReset | Сброс завершён | — |

## Методы экземпляра (через selectComponent)

| Метод | Описание | Возвращаемое значение |
| --- | --- | --- |
| validate() | Валидация всех полей (асинхронная, без короткого замыкания) | `Promise<Record<string, string>>` |
| validateField(prop) | Валидация отдельного поля | `Promise<Record<string, string>>` |
| resetFields() | Сброс всех полей (для каждого дочернего узла вызывается resetField) | — |

## Form.Item — элемент формы

`lh-form-item` — контейнер элемента формы: подпись (обязательная красная
звёздочка) + содержимое (элементы управления в слоте по умолчанию) + текст
ошибки. Без родительского form используется резервная конфигурация; собственные
props элемента rules / labelWidth / labelPosition имеют приоритет над
значениями, передаваемыми уровнем form.

```xml
<lh-form-item label="Имя пользователя" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| prop | Имя поля (поддерживает путь a.b; значение берётся по пути в model) | string | — |
| label | Текст подписи | string | — |
| rules | Правила уровня поля (если не переданы — откат к form-уровневым rules[prop]) | array | `[]` |
| required | Обязательное поле (добавляет красную звёздочку; также участвует в построении валидации) | boolean | `false` |
| label-width | Ширина подписи (если не передано — откат к form-уровневому значению) | string / number | — |
| label-position | Расположение подписи (если не передано — откат к form-уровневому значению) | string | — |
| show-message | Показывать текст ошибки валидации (также действует на уровне form) | boolean | `true` |
| value | Самостоятельное значение (при передаче имеет приоритет над чтением по пути prop из model формы) | any | — |

### Slots

| Слот | Описание |
| --- | --- |
| default | Элементы формы |

### Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onValidate | Валидация поля завершена | `{ prop, error, valid }` |
| onReset | Сброс поля | `{ prop, initialValue }` |

### Структура правила LhFormRule

| Поле | Описание |
| --- | --- |
| required | Обязательное поле |
| message | Текст ошибки |
| trigger | Отметка момента срабатывания (blur / change...; ядро её не интерпретирует, слой представления фильтрует по событиям) |
| type | Встроенная проверка типа (string / number / boolean / array / email / url; пустые значения пропускаются) |
| pattern | Проверка регулярным выражением (применяется только к строковым значениям) |
| min / max | Нижний / верхний предел для чисел; для строк / массивов — длина |
| len | Точная длина (string / array) |
| validator | Пользовательский валидатор: возвращает текст ошибки, поддерживает асинхронность (Promise) |
