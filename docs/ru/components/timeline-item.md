# TimelineItem (элемент хронологии)

Самостоятельный узел хронологии (точка + метка времени + содержимое): используется вместе с управляемым данными контейнером lh-timeline или собирается независимо.

> Адаптация на устройстве: позиционные параметры wxapp (side / isLast / mode) спускаются контейнером через parent relations; контейнер на стороне Alipay — это одиночный компонент, управляемый массивом items (без регистрационных отношений), поэтому в этом компоненте они реализованы как **самостоятельно объявленные props**. Соединительная линия и точка рисуются стилями share (псевдоэлементы + классы).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">Заказ создан</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">Оплата прошла успешно</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">Заказ закрыт</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">Оплата прошла успешно</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">Заказ закрыт</lh-timeline-item>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| timestamp | Текст метки времени | string | `''` |
| type | Семантический тип узла (primary / success / warning / danger; пусто — основной цвет по умолчанию) | string | — |
| hollow | Полый узел | boolean | `false` |
| side | Сторона узла (left / right; в режиме alternate вычисляется использующей стороной) | string | `left` |
| mode | Режим контейнера (left / alternate; зарегистрированный контракт, класс выражается через side) | string | `left` |
| is-last | Последний элемент (соединительная линия скрывается классом --last) | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое узла |
| dot | Пользовательская точка узла |
