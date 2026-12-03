# Step (шаг)

Независимый узел панели шагов (иконка-кружок + заголовок / описание), используется совместно с контейнером lh-steps на данных или собирается самостоятельно.

> Адаптация на платформе: позиционные параметры wxapp (index / status / clickable / lineLast)
> спускаются контейнером через parent relations; контейнер на стороне Alipay — единый
> компонент, управляемый данными items (без поверхности регистрации relations), поэтому этот
> компонент реализован как **независимые декларативные пропсы**, а при нажатии напрямую
> генерируется select, чтобы потребитель записал обратно current контейнера.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Заказ</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Оплата</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Отгрузка</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Получение</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-step title="Оплата" description="Ожидание оплаты" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок | string | `''` |
| description | Описание | string | `''` |
| icon | Пользовательская иконка (наивысший приоритет в цепочке фолбэков; finish ✓ / error ✕ / порядковый номер поочерёдно) | string | `''` |
| index | Порядковый номер шага (с 0; для фолбэка иконки и параметра select) | number | `-1` |
| status | Состояние шага (wait / process / finish / error) | string | `wait` |
| clickable | Кликабельный (при нажатии генерирует select) | boolean | `false` |
| line-last | Последний элемент в строке (соединительная линия снимается классом --line-last) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onSelect | Нажатие (при clickable) | `{ index }` |
