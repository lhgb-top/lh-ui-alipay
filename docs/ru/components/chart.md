# Диаграмма

Диаграммы (bar — столбчатая / line — линейная / pie — круговая / donut — кольцевая); легенду можно нажимать для переключения видимости серий / секторов, касание вызывает tooltip (предоставляется как TDesign, так и Ant Design Mini).

> Адаптация на конце: геометрия, шкалы, hit-тест и форматирование полностью проходят через
> чистые функции share `core/chart`; слой отрисовки canvas использует `<canvas type="2d">`
> и потребляет те же строки геометрических path (прямая отрисовка с разбором, без зависимости
> от Path2D — поддержка Path2D в контексте canvas 2d Alipay не тестировалась, R3); цвета темы
> разбираются через computedStyle скрытого view-зонда для токенов `var(--lh-chart-*)` (при
> неудаче откат к палитре того же источника, что и токены; поддержка зондового API
> проверяется на устройстве в R3); `wx.nextTick` → `setTimeout(0)`; вступительная анимация на
> requestAnimationFrame управляется узлом canvas (при отсутствии поддержки откат к
> setTimeout 16ms); скругление столбцов --lh-chart-bar-radius в v1 не отрисовывается (столбцы прямоугольные).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>Выручка</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>Расходы</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      холст canvas 2d (рендеринг на реальном устройстве)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">Нет данных</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип диаграммы (bar / line / area / pie / donut) | string | `line` |
| data | Данные (labels — метки категорий + series — последовательности данных) | object | `{ series: [] }` |
| height | Высота холста (px, ширина 100% по контейнеру) | number | `320` |
| animated | Вступительная анимация (на canvas rAF) | boolean | `true` |
| show-legend | Показывать легенду (нажатие переключает видимость) | boolean | `true` |
| show-tooltip | tooltip при касании | boolean | `true` |
| smooth | line / area: сглаживание ломаной (монотонная кубическая кривая Безье) | boolean | `false` |
| stack | bar / area: стековый вид | boolean | `false` |
| inner-radius | pie: отношение внутреннего радиуса (0 — сплошной; для donut по умолчанию 0.6) | number | `0` |
| empty-text | Текст состояния без данных (пустая строка → языковой пакет chart.empty) | string | `''` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| onSelect | Отпускание фиксирует затронутые данные | `{ label, seriesName, value, x, y }` |
