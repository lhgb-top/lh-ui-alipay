# Selector de fecha

Para seleccionar una fecha o un intervalo de fechas. El valor es una
**cadena** formateada según format (properties no puede transportar un
Date): en selección simple `yyyy-MM-dd`; en range, `start ~ end`; la
doble conversión pasa por parseDate / formatDate de share.

> La visibilidad es controlada: el propio componente no mantiene `visible`;
> la pulsación del disparador / la máscara / la cancelación solo emiten
> eventos. El panel surge centrado con posicionamiento fixed (sin medición
> popper); la máscara y el panel interceptan el desplazamiento con
> catchTouchMove. La navegación entre años y meses, la conmutación de vista
> (día → mes → año) y la captura a medias del range son estados internos del
> componente y no se exponen al exterior. En mode=date, al pulsar una fecha
> se obtiene el valor; datetime necesita el botón de confirmación (fusiona
> las componentes de hora del panel).

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-date-picker__input">
      <span class="lh-date-picker__value">2026-11-05</span>
      <span class="lh-date-picker__icon lh-iconfont lh-iconfont--date"></span>
    </div>
    <div class="lh-date-picker__panel" style="position: absolute; top: 100%; left: 0; width: 280px;">
      <div class="lh-date-picker-panel">
        <div class="lh-date-picker-panel__header">
          <span class="lh-date-picker-panel__btn">‹</span>
          <div class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">noviembre de 2026</span></div>
          <span class="lh-date-picker-panel__btn">›</span>
        </div>
        <div class="lh-date-picker-panel__weekdays">
          <span class="lh-date-picker-panel__weekday">Do</span>
          <span class="lh-date-picker-panel__weekday">Lu</span>
          <span class="lh-date-picker-panel__weekday">Ma</span>
          <span class="lh-date-picker-panel__weekday">Mi</span>
          <span class="lh-date-picker-panel__weekday">Ju</span>
          <span class="lh-date-picker-panel__weekday">Vi</span>
          <span class="lh-date-picker-panel__weekday">Sá</span>
        </div>
        <div class="lh-date-picker-panel__days">
          <div class="lh-date-picker-panel__day lh-date-picker-panel--other">1</div>
          <div class="lh-date-picker-panel__day">2</div>
          <div class="lh-date-picker-panel__day">3</div>
          <div class="lh-date-picker-panel__day">4</div>
          <div class="lh-date-picker-panel__day lh-date-picker-panel--today lh-date-picker-panel--selected">5</div>
          <div class="lh-date-picker-panel__day">6</div>
          <div class="lh-date-picker-panel__day">7</div>
        </div>
        <div class="lh-date-picker-panel__footer">
          <span class="lh-date-picker-panel__btn">Cancelar</span>
          <span class="lh-date-picker-panel__btn">Confirmar</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Selecciona una fecha"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Selección de intervalo

```xml
<lh-date-picker
  visible="{{visible}}"
  value="{{value}}"
  mode="range"
  clearable
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-date-picker>
```

El value de range tiene la forma `2026-11-01 ~ 2026-11-05`; la primera
pulsación entra en la captura a medias con realce, y la segunda normaliza
(start ≤ end) y emite el valor.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra el panel (controlado) | boolean | `false` |
| value | Valor enlazado (cadena formateada según format; range es `start ~ end`) | string | — |
| mode | Modo de selección (date / datetime / month / year / range) | string | `date` |
| size | Tamaño (small / medium / large) | string | `medium` |
| disabled | Si se deshabilita | boolean | `false` |
| clearable | Si se puede vaciar | boolean | `false` |
| placeholder | Texto marcador de posición (si no se pasa, toma del paquete de idioma «Selecciona una fecha») | string | — |
| format | Cadena de formateo (tokens yyyy / MM / dd / HH / mm / ss; si no se pasa, se deduce del mode) | string | — |
| first-day-of-week | Primer día de la semana (0=domingo … 6=sábado) | number | `0` |
| min-date | Límite inferior seleccionable (mismo formato que value) | string | — |
| max-date | Límite superior seleccionable (mismo formato que value) | string | — |
| z-index | Jerarquía (si no se establece, toma la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Variación del valor (pulsación de fecha / vaciado) | `{ value }` |
| onConfirm | Pulsación del botón de confirmación | `{ value }` |
| onClear | Pulsación del botón de vaciado | — |
| onVisibleChange | Variación de la visibilidad | `{ visible }` |
| onClose | Cierre (máscara / cancelación) | `{ reason }` (maskClick / cancel) |
