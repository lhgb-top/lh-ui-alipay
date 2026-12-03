# Лента времени

Наглядно представляет поток событий во времени. Данные узлов идут через prop `items` (управляемые данными, заменяют дочерние компоненты в слотах); соединительная линия и точки рисуются стилями share. Компонент чисто демонстрационный, событий нет.

> Пользовательская точка узла (слот dot) на устройстве не предоставляется — единая точка из стилей share. Семантические типы узла: primary / success / warning / danger; hollow — полый узел.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">Заявка подана</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">Отклонено при проверке: не хватает материалов</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">Ожидание повторной подачи</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: 'Заявка подана', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: 'Проверка пройдена', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: 'Отклонено при проверке: не хватает материалов', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: 'Ожидание повторной подачи', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Данные узлов (timestamp / content / type / hollow) | array | `[]` |
| mode | Режим раскладки (left — слева / alternate — попеременно слева и справа) | string | `left` |

## Events

Нет (чисто демонстрационный компонент).
