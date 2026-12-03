# Selector de hora

Selector de hora. El valor es una **cadena** de hora formateada según format
(p. ej. `09:30:00`); la conversión en ambos sentidos se realiza con
parseTime / formatTime de share.

> Visibilidad controlada: el propio componente no mantiene `visible`; pulsar el
> disparador / la máscara / cancelar solo emite eventos. La plataforma no tiene
> semántica nativa de selector de ruleta: las columnas de hora se presentan
> como listas de pulsación: al pulsar un elemento de columna se emite `change`
> inmediatamente y `confirm` emite el valor final; el número de columnas lo
> determinan los tokens HH / mm / ss que aparezcan en format. El isRange de
> share (selección de intervalo) y el contrato de funciones de deshabilitación
> no se exponen en la plataforma; la selección de intervalo se implementa
> combinando dos time-picker.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 160px;">
    <div class="lh-time-picker__input">
      <span class="lh-time-picker__value">09:30:00</span>
      <span class="lh-time-picker__icon lh-iconfont lh-iconfont--clock"></span>
    </div>
    <div class="lh-time-picker__panel" style="position: absolute; top: 100%; left: 0; width: 240px;">
      <div class="lh-time-picker-panel">
        <div class="lh-time-picker-panel__columns">
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Hora</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">08</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">09</div>
              <div class="lh-time-picker-panel__column-item">10</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Min</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item">29</div>
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
              <div class="lh-time-picker-panel__column-item">31</div>
            </div>
          </div>
          <div class="lh-time-picker-panel__column">
            <div class="lh-time-picker-panel__column-header"><span class="lh-time-picker-panel__column-title">Seg</span></div>
            <div class="lh-time-picker-panel__column-body">
              <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
              <div class="lh-time-picker-panel__column-item">01</div>
            </div>
          </div>
        </div>
        <div class="lh-time-picker-panel__footer">
          <span>Cancelar</span>
          <span>Confirmar</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-time-picker
  visible="{{visible}}"
  value="{{value}}"
  placeholder="Selecciona la hora"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
  onConfirm="onConfirm"
></lh-time-picker>
```

```ts
Page({
  data: { visible: false, value: '' },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value }) },
  onConfirm(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra el panel (controlado) | boolean | `false` |
| value | Valor enlazado (cadena de hora formateada según format) | string | — |
| format | Cadena de formato (los tokens HH / mm / ss que aparecen determinan las columnas del panel) | string | `HH:mm:ss` |
| size | Tamaño (small / medium / large) | string | `medium` |
| disabled | Si está deshabilitado | boolean | `false` |
| clearable | Si se puede vaciar | boolean | `false` |
| placeholder | Texto de marcador de posición (si no se pasa, toma del paquete de idioma «Selecciona la hora») | string | — |
| hour-step | Paso de las horas | number | `1` |
| minute-step | Paso de los minutos | number | `1` |
| second-step | Paso de los segundos | number | `1` |
| z-index | Jerarquía (si no se establece, toma la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Pulsación de elemento de columna (selección inmediata) / vaciado | `{ value }` |
| onConfirm | Pulsación del botón de confirmación (selección actual del panel) | `{ value }` |
| onClear | Pulsación del botón de vaciado | — |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onClose | Cierre (máscara / cancelar) | `{ reason }` (maskClick / cancel) |
