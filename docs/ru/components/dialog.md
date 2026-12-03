# Диалог

Диалог с маской на уровне страницы. Проброс скролла перехватывается через `catchtouchmove` (в мини-программах нет DOM-решения).

> В мини-программах нет клавиши ESC, `close-on-press-escape` объявлен (выравнивание API),
> но на конце не действует.

<div class="sim-frame">
  <!-- класс mask использует fixed-позиционирование; в симуляторе он понижен до локального абсолютного позиционирования -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Подсказка</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">Удалить эту запись?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Отмена</button>
        <button class="lh-button lh-button--primary lh-button--small">ОК</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button type="primary" onClick="open">Открыть</lh-button>

<lh-dialog visible="{{visible}}" title="Подсказка" onClose="onClose">
  <view>Область содержимого</view>
  <view slot="footer">
    <lh-button onClick="onClose">Отмена</lh-button>
    <lh-button type="primary" onClick="onConfirm">ОК</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Показывать | boolean | `false` |
| title | Заголовок | string | — |
| width | Ширина (число дополняется px) | number / string | — |
| top | Отступ сверху | string | — |
| lock-scroll | Блокировка прокрутки (catchtouchmove на маске) | boolean | `true` |
| close-on-click-modal | Закрытие по нажатию на маску | boolean | `true` |
| close-on-press-escape | Закрытие по ESC (на конце игнорируется) | boolean | `true` |
| position | Положение (top / center / bottom) | string | `center` |
| z-index | Уровень слоя (без настройки берётся из глобальной конфигурации `getLhConfig().zIndex`) | number | Глобальная конфигурация |

## Slots

| Слот | Описание |
| --- | --- |
| default | Область содержимого |
| footer | Область действий (ряд кнопок) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onClose | Закрытие | `{ reason }` (modalClick / close) |
