# Закрепление

Закрепляет элементы страницы в заданной позиции (аналог компонента Sticky из TDesign / Ant Design Mini).

> На платформе два пути (зарегистрировано в комментарии заголовка, фактические измерения предстоит заполнить): только `offset-top` идёт через **CSS sticky** (`position: sticky; top: Npx` — инлайн-отображение, без измерений); `offset-bottom > 0` или заданный target включает **точный режим** — на этапе ready измеряется rect плейсхолдера как базовая линия, входные данные прокрутки записываются пользователем через prop `scroll-top` (onPageScroll страницы / onScroll scroll-view) и передаются в чистую функцию share `isAffixFixed`. После выхода из потока при fixed равновысокий плейсхолдер строится через инлайн-style (в share нет BEM-класса плейсхолдера, создавать класс запрещено).
>
> Ограничение: компонент не может отслеживать прокрутку контейнеров-предков, без привязки `scroll-top` точный путь не работает.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">Закреплено сверху</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">Закреплено сверху</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| offset-top | Отступ от верхнего края (px; только при этом значении работает CSS sticky) | number | `0` |
| offset-bottom | Отступ от нижнего края (>0 включает точный режим) | number | `0` |
| disabled | Отключить закрепление | boolean | `false` |
| scroll-top | Запись позиции прокрутки (входные данные прокрутки в точном режиме, привязывается пользователем) | number | `0` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Закрепляемое содержимое |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onFixedChange | Изменение состояния закрепления | `{ fixed }` |
