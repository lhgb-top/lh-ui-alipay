# Transferencia

Traslado con casillas entre dos paneles: panel izquierdo (origen) y panel
derecho (destino), cada uno con su propia caja de búsqueda y selección total;
los botones centrales trasladan los elementos marcados.

> Nota de plataforma: las listas de las dos columnas usan scroll-view con
> desplazamiento vertical; las casillas usan el `<checkbox>` nativo (la
> pulsación en toda la fila activa la casilla); el checkbox nativo no tiene
> estado indeterminate, por lo que la selección parcial solo se refleja en el
> texto del contador. La navegación por teclado no está implementada, ya que la
> plataforma no dispone de eventos de teclado. Los títulos de los paneles y los
> textos de estado vacío toman por defecto el paquete de idioma y se pueden
> sobrescribir con `left-title` / `right-title`.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 8px; padding: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Lista 1</span>
        <span class="lh-transfer-panel__count">4 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <input class="lh-transfer-panel__search" placeholder="Escribe para buscar" style="width: 100%; box-sizing: border-box; padding: 4px 8px; font-size: 13px;" />
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Manzana</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" /> Uva</div>
        </div>
      </div>
    </div>
    <div class="lh-transfer__actions" style="display: flex; flex-direction: column; gap: 4px;">
      <button class="lh-transfer__button">›</button>
      <button class="lh-transfer__button">‹</button>
    </div>
    <div class="lh-transfer-panel" style="flex: 1; min-width: 0;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__check-all"><input type="checkbox" /> Lista 2</span>
        <span class="lh-transfer-panel__count">2 / 6</span>
      </div>
      <div class="lh-transfer-panel__body">
        <div class="lh-transfer-panel__list">
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Plátano</div>
          <div class="lh-transfer-panel__item"><input type="checkbox" checked /> Mango</div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-transfer
  data="{{transferData}}"
  value="{{value}}"
  onInput="onTransferInput"
  onChange="onTransferChange"
></lh-transfer>
```

```ts
Page({
  data: {
    value: [2, 4],
    transferData: [
      { key: 1, label: 'Manzana' },
      { key: 2, label: 'Plátano' },
      { key: 3, label: 'Uva', disabled: true },
      { key: 4, label: 'Mango' },
    ],
  },
  onTransferInput(event) {
    this.setData({ value: event.detail?.value ?? [] })
  },
  onTransferChange(event) {
    const d = event.detail ?? {}
    console.log('transfer change', d.value, d.direction)
  },
})
```

Al pasar un array en `value` el componente es controlado (equivalente al
modelValue de las demás plataformas) y el evento `input` debe ser reescrito por
la capa exterior; si no se pasa `value`, se usa el estado interno del
componente. Las casillas marcadas son solo un borrador: al pulsar los botones
centrales se realiza el traslado y se emiten `input` / `change` (`direction` es
`left-to-right` / `right-to-left`).

## Títulos de panel personalizados y deshabilitado

```xml
<lh-transfer data="{{transferData}}" left-title="Frutas sin seleccionar" right-title="Frutas seleccionadas"></lh-transfer>
<lh-transfer data="{{transferData}}" disabled></lh-transfer>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Conjunto de claves de la zona de origen (lado izquierdo); al pasar un array es controlado, en caso contrario es estado interno | array | — |
| data | Datos totales (repartidos a izquierda y derecha según key; cada item puede estar disabled) | array | `[]` |
| left-title | Título del panel izquierdo (si no se pasa, toma del paquete de idioma) | string | Paquete de idioma `transfer.sourceTitle` |
| right-title | Título del panel derecho (si no se pasa, toma del paquete de idioma) | string | Paquete de idioma `transfer.targetTitle` |
| disabled | Si está deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Sincronización del valor (semántica v-model; en modo controlado se debe reescribir value) | `{ value }` |
| onChange | Se emite tras el traslado | `{ value, direction }` |
