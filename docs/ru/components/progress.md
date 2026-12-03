# Индикатор выполнения

Линейный индикатор выполнения: дорожка + заполненный отрезок + текст процента; цвет / статус / толщина линии настраиваются.

> Адаптация на устройстве: `type="circle"` отрисовывается через **canvas 2d** (базовое кольцо + дуга прогресса, dpr сходится к логическим координатам; в старых базовых библиотеках без узла canvas 2d тихо пропускается). `strokeStyle` canvas не разбирает `var(--lh-*)` — явный цвет `color` в приоритете, при отсутствии берётся константа fallback светлого токена по status, **цвет дуги в тёмной теме не переключается вместе с `.dark`** (для тёмной темы передайте color явно). `color` принимает только строку (AXML не может привязать функцию), функциональная форма и пользовательский текст `format` на устройстве не поддерживаются — текст всегда округляет процент.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

Процент подвергается клампу в диапазон 0-100 через share `clampPercent`; при `percentage` равном 100 статус автоматически выводится как `success`.

## Пользовательский цвет и статус

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

Строка `color` в приоритете над цветом статуса; при явном `status` автоматический вывод success при 100 не применяется.

## Толщина линии и скрытие текста

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| percentage | Процент выполнения (0-100, с клампом) | number | `0` |
| type | Тип (line / circle; circle отрисовывается через canvas 2d) | string | `line` |
| status | Статус (normal / success / warning / exception; при 100 автоматически success) | string | `normal` |
| color | Цвет индикатора (строка, функция не поддерживается) | string | — |
| stroke-width | Толщина линии (для формы line — высота в px) | number | `6` |
| width | Ширина холста circle (для формы line не используется, сохранено для выравнивания API) | number | `126` |
| show-text | Показывать ли текст процента | boolean | `true` |

## Events

Компонент является чисто демонстрационным, выходных событий нет.
