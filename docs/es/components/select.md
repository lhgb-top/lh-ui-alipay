# Selector

Selector desplegable. Los datos de las opciones pasan por la prop `options`; la
visibilidad es controlada (prop `visible`, igual que lh-dropdown): al pulsar el
disparador se emite `visible-change` y la capa exterior decide la visibilidad.

> En el extremo no hay semántica de hover / teclado: la cadena de resaltado con
> las teclas de dirección no se implementa y la pulsación de la opción
> selecciona directamente. La cadena de filtrado de filterable es un estado
> interno del componente (se vacía tras la selección). No hay medición DOM ni
> tiempo de ejecución popper: la posición del panel es un ajuste preestablecido
> scss (posicionamiento relativo del ancestro + posicionamiento absoluto del
> desplegable) y la capa de interceptación exterior es un elemento estructural.
> La selección múltiple y la búsqueda remota no son compatibles en el extremo.

<div class="sim-frame">
  <div style="position: relative; display: inline-block; min-width: 180px;">
    <div class="lh-select lh-select--open">
      <div class="lh-select__trigger">
        <div class="lh-select__value">Shanghái</div>
        <div class="lh-select__actions">
          <span class="lh-select__arrow lh-iconfont lh-iconfont--arrow-up"></span>
        </div>
      </div>
      <div class="lh-select__dropdown" style="position: absolute; top: 100%; left: 0; min-width: 100%;">
        <div class="lh-select__option">Pekín</div>
        <div class="lh-select__option lh-select__option--selected">Shanghái</div>
        <div class="lh-select__option lh-select__option--disabled">Guangzhou</div>
        <div class="lh-select__option">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-select
  visible="{{visible}}"
  value="{{value}}"
  options="{{options}}"
  placeholder="Selecciona una ciudad"
  onVisibleChange="onVisibleChange"
  onChange="onChange"
></lh-select>
```

```ts
Page({
  data: {
    visible: false,
    value: '',
    options: [
      { label: 'Pekín', value: 'beijing' },
      { label: 'Shanghái', value: 'shanghai' },
      { label: 'Guangzhou', value: 'guangzhou', disabled: true },
      { label: 'Shenzhen', value: 'shenzhen' },
    ],
  },
  onVisibleChange(e) { this.setData({ visible: e.detail.visible }) },
  onChange(e) { this.setData({ value: e.detail.value, visible: false }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor actual (uno de options[].value; null / no encontrado se considera sin selección) | string / number / boolean | `null` |
| options | Datos de las opciones (label / value / disabled) | array | `[]` |
| placeholder | Texto del marcador de posición (si no se transmite, toma el paquete de idiomas «Selecciona») | string | — |
| disabled | Si se deshabilita | boolean | `false` |
| clearable | Si se puede vaciar | boolean | `false` |
| filterable | Si se puede filtrar (la entrada dentro del disparador filtra por label) | boolean | `false` |
| size | Tamaño (small / medium / large) | string | Configuración global / `medium` |
| visible | Si el panel desplegable está desplegado (controlado) | boolean | `false` |
| popper-class | Clase personalizada de la capa emergente | string | — |
| z-index | Nivel (si no se establece, pasa por la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Selección de una opción | `{ value, option, index }` |
| onClear | Pulsación del botón de vaciado | — |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onClose | Cierre del panel (pulsación de una opción / pulsación de la máscara) | — |
