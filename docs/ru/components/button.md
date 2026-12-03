# Кнопка

Привычная кнопка действия: нативный тег `<button>` сохраняет отправку формы и открытые возможности Alipay.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">Основная кнопка</button>
    <button class="lh-button lh-button--success lh-button--medium">Успех</button>
    <button class="lh-button lh-button--warning lh-button--medium">Предупреждение</button>
    <button class="lh-button lh-button--danger lh-button--medium">Опасность</button>
    <button class="lh-button lh-button--default lh-button--medium">Кнопка по умолчанию</button>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button type="primary">Основная кнопка</lh-button>
<lh-button type="success">Успех</lh-button>
<lh-button type="warning">Предупреждение</lh-button>
<lh-button type="danger">Опасность</lh-button>
```

## Отключение и состояние загрузки

```xml
<lh-button disabled>Отключена</lh-button>
<lh-button loading>Загрузка</lh-button>
```

## Блочная / скруглённая / круглая / простая

```xml
<lh-button block>Блочная кнопка</lh-button>
<lh-button round>Скруглённая</lh-button>
<lh-button circle>Круглая</lh-button>
<lh-button plain>Простая</lh-button>
```

## Открытые возможности Alipay

`open-type` пробрасывается встроенному `<button>` (getAuthorize / share и другие открытые возможности Alipay; не взаимозаменяемы с getUserInfo / getPhoneNumber на платформе WeChat), обратный вызов с исходным detail приходит через `onOpentypeevent`:

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">Получить авторизацию</lh-button>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип (default / primary / success / warning / danger / info) | string | `default` |
| size | Размер (mini / small / medium / large / x-large) | string | Глобальная конфигурация или `medium` |
| plain | Простая кнопка | boolean | `false` |
| block | Блочная вёрстка | boolean | `false` |
| round | Скруглённая | boolean | `false` |
| circle | Круглая | boolean | `false` |
| loading | Состояние загрузки | boolean | `false` |
| disabled | Отключена | boolean | `false` |
| open-type | Открытая возможность Alipay (пробрасывается встроенному button) | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Текст кнопки |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Нажатие (отключённая / в состоянии загрузки не срабатывает) | — |
| onOpentypeevent | Обратный вызов открытой возможности Alipay | detail нативного события |
