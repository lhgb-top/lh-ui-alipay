# Наверх BackTop

Кнопка возврата к верху страницы, появляющаяся, когда дистанция прокрутки превышает порог (аналог компонента TDesign).

> Платформенная адаптация (зарегистрировано в комментарии заголовка): `resolveScrollTarget` / `getScrollTop` / `backToTop` / `supportsScrollEnd` из share (прямое обращение к document.querySelector / window.scrollTo / matchMedia) не импортируются — удалены целиком (обратное утверждение spec). Видимость управляется prop `scroll-top` (записывается из onPageScroll страницы); возврат к верху на уровне страницы идёт через `my.pageScrollTo({ scrollTop: 0, duration })`, внутри компонента (режим scroll-view) используется собственный scroll-view, принимающий slot, и выполняется setData scroll-top 0. Классы fade-перехода (семантика Vue transition) на платформе не применяются, появление/скрытие идёт через `a:if`.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">Наверх</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visibility-height | Порог появления (px) | number | `200` |
| duration | Длительность возврата к верху (мс) | number | `300` |
| target | Селектор цели (для регистрации в режиме scroll-view) | string | `page` |
| scroll-top | Запись позиции прокрутки (onPageScroll страницы) | number | `0` |
| height | Высота триггера (число дополняется px) | number / string | — |
| right | Отступ справа | number | `20` |
| bottom | Отступ снизу | number | `20` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClick | Нажатие по кнопке (возврат к верху выполняется пользователем или автоматически в режиме scroll-view внутри компонента) | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое триггера (по умолчанию рендерится встроенная кнопка) |
