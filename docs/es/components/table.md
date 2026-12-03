# Tabla

Tabla basada en datos: configuración de columnas `columns` + datos de fila `data`;
el posicionamiento en cuadrícula de la cabecera, las filas resultantes de ordenar
y filtrar, y el segmento virtual son precalculados por la capa logic y entregados
a setData.

> Nota de plataforma: el `:nth-child(even)` de las franjas se reescribe en la
> sanitización de estilos share como clase modificadora `--even`
> (ACSS no admite `:nth-*`); la paridad la precalcula el lado del dispositivo
> añadiendo la clase. Las props de tipo función `sorter` / `formatter` /
> `filterMethod` no son compatibles en la plataforma (las properties de los
> miniprogramas no pueden recibir funciones): el ordenado siempre usa
> comparación numérica / de cadenas, el filtrado es por igualdad exacta de prop y
> la celda siempre renderiza el texto `String(value)`; el arrastre del ancho de
> columna y la semántica de teclado no existen en la plataforma. El desplazamiento
> sticky de las columnas fijas se precalcula según la fuente share; el
> comportamiento real de adherencia debe verificarse en las DevTools.

<div class="sim-frame">
  <div class="lh-table lh-table--stripe lh-table--border" style="padding: 12px; font-size: 13px;">
    <div class="lh-table__header" style="display: grid; grid-template-columns: 120px 100px 140px;">
      <div class="lh-table__header-row" style="display: contents;">
        <div class="lh-table__cell">Nombre</div>
        <div class="lh-table__cell lh-table__cell--center">Edad</div>
        <div class="lh-table__cell">Ciudad</div>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Zhang San</div>
        <div class="lh-table__cell lh-table__cell--center">28</div>
        <div class="lh-table__cell">Hangzhou</div>
      </div>
      <div class="lh-table__row lh-table__row--even" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Li Si</div>
        <div class="lh-table__cell lh-table__cell--center">34</div>
        <div class="lh-table__cell">Shanghái</div>
      </div>
      <div class="lh-table__row" style="display: grid; grid-template-columns: 120px 100px 140px;">
        <div class="lh-table__cell">Wang Wu</div>
        <div class="lh-table__cell lh-table__cell--center">22</div>
        <div class="lh-table__cell">Shenzhen</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-table
  columns="{{columns}}"
  data="{{rows}}"
  row-key="id"
  onRowClick="onRowTap"
></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Nombre', width: 100 },
      { prop: 'age', label: 'Edad', width: 80, align: 'center', sortable: true },
      { prop: 'city', label: 'Ciudad', width: 120 },
    ],
    rows: [
      { id: 1, name: 'Zhang San', age: 28, city: 'Hangzhou' },
      { id: 2, name: 'Li Si', age: 34, city: 'Shanghái' },
    ],
  },
  onRowTap(event) {
    console.log('row click', event.detail?.rowIndex, event.detail?.row)
  },
})
```

El desplazamiento horizontal lo soporta un scroll-view exterior; los anchos de
columna numéricos están en px y, cuando todos son convertibles a px, la capa
interior se expande según el ancho total.

## Franjas y bordes

```xml
<lh-table columns="{{columns}}" data="{{rows}}" stripe border></lh-table>
```

## Orden y filtrado

```xml
<lh-table
  columns="{{sortColumns}}"
  data="{{rows}}"
  default-sort-prop="age"
  default-sort-order="asc"
  onSortChange="onSortChange"
  onFilterChange="onFilterChange"
></lh-table>
```

Al pulsar el orden se cicla `asc → desc → ninguno`; el panel de filtros se abre
desde el disparador de la cabecera (la posición se mide con
`createSelectorQuery`, con retroceso debajo de la fila de cabecera si falla) y
los botones confirmar / restablecer escriben el valor del filtro y emiten
`filterChange`. Para un filtro controlado se pasa el objeto `filtered-values`
(indexado por prop).

```ts
{
  prop: 'city',
  label: 'Ciudad',
  filters: [
    { text: 'Hangzhou', value: 'Hangzhou' },
    { text: 'Shanghái', value: 'Shanghái' },
  ],
}
```

## Columnas fijas y desplazamiento

```xml
<lh-table columns="{{fixedColumns}}" data="{{rows}}" max-height="240"></lh-table>
```

Las columnas hoja con `fixed: 'left' / 'right'` precalculan el desplazamiento
sticky; al definir `height` se activa el desplazamiento virtual (el alto de fila
es `row-height`), y `max-height` solo limita la altura con desplazamiento.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos de las filas | array | `[]` |
| columns | Configuración de columnas (children configura una cabecera multinivel) | array | `[]` |
| height | Altura fija (al definirla se activa el desplazamiento virtual) | number / string | — |
| max-height | Altura máxima (desplazamiento al superarla) | number / string | — |
| row-height | Altura de fila (unidad de ventana del desplazamiento virtual) | number | `LH_TABLE_ROW_HEIGHT` |
| stripe | Franjas (clase precalculada --even) | boolean | `false` |
| border | Borde | boolean | `false` |
| size | Tamaño (default / small / large) | string | `default` |
| row-key | Campo de clave de fila (por defecto retrocede al índice de la fila) | string | `id` |
| default-sort-prop | Campo del orden inicial | string | — |
| default-sort-order | Dirección del orden inicial (asc / desc) | string | — |
| default-filtered-values | Valores de filtro iniciales (indexados por prop) | object | `{}` |
| filtered-values | Valores de filtro controlados (al pasar un objeto, es controlado) | object | — |

## Configuración de columnas (elemento de columns)

| Campo | Descripción | Tipo |
| --- | --- | --- |
| prop | Nombre del campo de datos | string |
| label | Título de la columna | string |
| width | Ancho de columna (los numéricos son px) | number / string |
| align | Alineación (left / center / right) | string |
| fixed | Columna fija (left / right; requiere width) | string |
| sortable | Ordenable | boolean |
| filters | Opciones de filtro de la columna (solo columnas hoja; text / value) | array |
| filter-multiple | Si el panel de filtro es de selección múltiple (por defecto true) | boolean |
| children | Columnas secundarias (configura una cabecera multinivel) | array |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onSortChange | Cambio de orden | `{ prop, order }` (order vacío significa que se cancela el orden) |
| onFilterChange | Confirmación / restablecimiento del filtro | `{ prop, values }` |
| onRowClick | Pulsación de fila | `{ row, rowIndex }` |
