# Аватар

Аватар: три формы — изображение, иконка, текст; при ошибке загрузки автоматический каскадный откат.

> Платформенные отличия: изображение идёт через `<image mode>`, для значения `scale-down` параметра `fit` нет полностью эквивалентного режима, выбран ближайший по смыслу aspectFit (отклонение зарегистрировано).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">Т</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">К</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="Тушь"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="Тушь"></lh-avatar>
</lh-space>
```

## Размер и форма

```xml
<lh-avatar text="М" size="small"></lh-avatar>
<lh-avatar text="Б" size="large"></lh-avatar>
<lh-avatar text="К" shape="square"></lh-avatar>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| src | Адрес изображения; при пустом значении последовательный откат на иконку, затем текст | string | — |
| alt | Альтернативный текст при ошибке загрузки изображения, одновременно служит именем доступности | string | — |
| icon | Имя иконки (показывается, когда src пуст или загрузка не удалась) | string | — |
| text | Содержимое текстового аватара (для отображения берётся первый символ) | string | — |
| shape | Форма (circle / square) | string | `circle` |
| size | Размер (mini / small / medium / large / x-large; пустая строка — откат к глобальной конфигурации) | string | Глобальная конфигурация или `medium` |
| fit | Режим обрезки изображения (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onError | Ошибка загрузки изображения (компонент уже автоматически откатился на иконку / текст) | — |
