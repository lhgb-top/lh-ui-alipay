# Результат

Страница результата: значок статуса + заголовок + подзаголовок + зона дополнительных действий (представлена в Ant Design Mini / Vant / TDesign).

> Адаптация на устройстве: значок результата представлен глифом iconfont (шаблоны MP не поддерживают svg), значок статуса по умолчанию выдаётся share getResultIconName; title / sub-title — декларативные текстовые props, слот по умолчанию содержит зону дополнительных действий.

<div class="sim-frame">
  <div class="lh-result lh-result--success">
    <div class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 48px;"></div>
    <div class="lh-result__title">Операция выполнена успешно</div>
    <div class="lh-result__subtitle">Сохранено в черновики</div>
    <div class="lh-result__extra">Зона дополнительных действий</div>
  </div>
  <div class="lh-result lh-result--error">
    <div class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 48px;"></div>
    <div class="lh-result__title">Ошибка операции</div>
    <div class="lh-result__subtitle">Сбой сети, повторите попытку позже</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-result status="success" title="Операция выполнена успешно" sub-title="Сохранено">
  <view>Слот по умолчанию содержит зону дополнительных действий</view>
</lh-result>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| status | Статус результата (info / success / warning / error) | string | `info` |
| icon | Имя пользовательского значка (глиф iconfont; пустая строка = значок статуса по умолчанию) | string | — |
| icon-size | Размер шрифта значка (px) | number | `64` |
| title | Заголовок | string | `''` |
| sub-title | Подзаголовок | string | `''` |
