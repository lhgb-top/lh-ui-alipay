# Выдвижная панель

Выдвижная панель с маской (боковая / со всех сторон). Сквозная прокрутка перехватывается через `catchtouchmove`.

> Перехват фокуса (focus-trap) — семантика DOM, не имеющая смысла на устройстве:
> контракт `shouldDrawerTrapFocus` сохранён, но игнорируется.
> Если `size` не задан, ширина / высота берётся из пресета share согласно direction.

<div class="sim-frame">
  <div class="lh-drawer__mask" style="position: absolute; inset: 32px 12px;">
    <div class="lh-drawer__panel lh-drawer__panel--right" style="position: relative; inset: auto; width: 180px; height: 100%; margin: 0 0 0 auto;">
      <div class="lh-drawer__header">
        <span class="lh-drawer__title">Заголовок панели</span>
        <span class="lh-drawer__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-drawer__body" style="font-size: 13px;">Содержимое правой панели</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button onClick="open">Открыть панель</lh-button>

<lh-drawer visible="{{visible}}" title="Заголовок панели" direction="right" onClose="onClose">
  <view>Содержимое</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Отображение (управляемое) | boolean | `false` |
| title | Заголовок | string | — |
| direction | Направление (right / left / top / bottom) | string | `right` |
| size | Размер панели (width/height; число дополняется до px; если не задано, берётся резерв share 30% согласно direction) | number / string | `30%` |
| mask-closable | Закрытие по нажатию на маску | boolean | `false` |
| show-close | Кнопка закрытия в правом верхнем углу | boolean | `true` |
| lock-scroll | Блокировка прокрутки (catchtouchmove) | boolean | `true` |
| close-on-esc | Закрытие по ESC (на устройстве игнорируется) | boolean | `true` |
| z-index | Уровень слоя (если не задан — глобальная конфигурация) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Область содержимого |
| footer | Нижняя область действий |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClose | Закрытие | `{ reason }` (maskClick / close) |
