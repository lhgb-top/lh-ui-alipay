# Calendario

Vista de calendario que admite tres modos de selección: único, por rango y
múltiple. El valor es de tipo **cadena**: single → `yyyy-MM-dd`; range →
`start ~ end`; multiple → varias fechas separadas por comas.

> El panel por defecto se muestra de forma permanente (visible es `true` por
> defecto); en modo input, el panel se posiciona de forma absoluta debajo del
> campo de entrada y su visibilidad la controla `visible`.
> La navegación de año/mes y la recogida a medio camino del range son estados
> internos del componente y no se exponen al exterior.
> min-date / max-date conforman el rango seleccionable (un rango invertido se
> normaliza con `normalizeCalendarSpan` de share).

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__header">
        <span class="lh-calendar__title">Noviembre de 2026</span>
        <div class="lh-calendar__actions">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__nav">‹</span>
            <span class="lh-calendar__nav">Hoy</span>
            <span class="lh-calendar__nav">›</span>
          </div>
        </div>
      </div>
      <div class="lh-calendar__row">
        <span class="lh-calendar__weekday">D</span>
        <span class="lh-calendar__weekday">L</span>
        <span class="lh-calendar__weekday">M</span>
        <span class="lh-calendar__weekday">X</span>
        <span class="lh-calendar__weekday">J</span>
        <span class="lh-calendar__weekday">V</span>
        <span class="lh-calendar__weekday">S</span>
      </div>
      <div class="lh-calendar__row">
        <div class="lh-calendar__cell lh-calendar__cell--outside">1</div>
        <div class="lh-calendar__cell">2</div>
        <div class="lh-calendar__cell">3</div>
        <div class="lh-calendar__cell">4</div>
        <div class="lh-calendar__cell lh-calendar__cell--today lh-calendar__cell--selected">5</div>
        <div class="lh-calendar__cell">6</div>
        <div class="lh-calendar__cell">7</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-calendar value="{{value}}" onChange="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: '' },
  onChange(e) { this.setData({ value: e.detail.value }) },
})
```

## Selección de rango

```xml
<lh-calendar
  value="{{value}}"
  selection="range"
  min-date="2026-11-01"
  max-date="2026-11-30"
  first-day-of-week="{{1}}"
  onChange="onChange"
></lh-calendar>
```

El valor de range tiene la forma `2026-11-01 ~ 2026-11-05`; la primera
pulsación entra en el resaltado a medio camino, y la segunda pulsación
devuelve el valor ya normalizado.

## Modo de campo de entrada

```xml
<lh-calendar
  input-mode
  visible="{{visible}}"
  value="{{value}}"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-calendar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor vinculado (forma de cadena, véase el contrato del inicio del archivo) | string | — |
| selection | Modo de selección (single / range / multiple) | string | `single` |
| min-date | Límite inferior seleccionable (`yyyy-MM-dd`) | string | — |
| max-date | Límite superior seleccionable (`yyyy-MM-dd`) | string | — |
| first-day-of-week | Primer día de la semana (0=domingo … 6=sábado) | number | `0` |
| input-mode | Modo de disparo mediante campo de entrada | boolean | `false` |
| visible | Si se muestra el panel (controlado en modo input) | boolean | `true` |
| z-index | Nivel de capa (para el panel en modo input; si no se establece, recurre a la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Cambio del resultado de la selección | `{ value }` |
| onSelect | Pulsación de una fecha | `{ value, year, month, day }` |
| onVisibleChange | Cambio de visibilidad (modo input) | `{ visible }` |
