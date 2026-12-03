# Panel flotante

Panel flotante: panel fijado en la parte inferior con adsorción; la cabecera (o
el área de contenido cuando se activa) sigue el arrastre -touch y, al soltar, se
ajusta al punto de anclaje más cercano. La geometría de los puntos de anclaje
(conversión de porcentajes, orden ascendente y deduplicación, limitación de
altura, adsorción al anclaje más cercano) tiene su fuente única en share
core/floating-panel; la forma fixed de la capa de vista y las clases BEM
provienen de share styles/floating-panel.

> **Diferencia de plataforma (registrada)**: `update:modelValue` lleva dos puntos
> + camelCase, y AXML no permite enlazarlo con la forma `on` + camelCase
> (registro existente en este repositorio; consulta los comentarios de cabecera
> de lh-autocomplete / lh-color-picker); la capa del componente sigue ejecutando
> `triggerEvent('update:modelValue')` para cumplir el contrato de nombres de
> eventos de los seis extremos, y además emite `change` (`detail: { index }`)
> como canal equivalente de reescritura enlazable desde AXML: **en este extremo
> se recomienda enlazar `onChange`**. La altura de la ventana se obtiene de
> `my.getSystemInfoSync().windowHeight` (en un entorno que no es de
> miniprograma se retrocede a 667, lo que solo afecta a la base de conversión de
> los anclajes porcentuales). Cuando `anchors` recibe un arreglo vacío
> (predeterminado), se retrocede a los anclajes predeterminados de share
> `[60, '40%']`.

## Uso básico

Uso controlado: `model-value` se enlaza al índice del punto actual y `onChange`
lo reescribe:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
>
  <view>Contenido del panel (slot default)</view>
</lh-floating-panel>
```

```ts
Page({
  data: {
    anchors: [], // arreglo vacío = sin definir → retroceso a los anclajes predeterminados [60, '40%']
    index: 0,
  },
  onChange(e) {
    this.setData({ index: e.detail.index })
  },
})
```

## Anclajes personalizados

Los anclajes son valores numéricos en px o cadenas de `'porcentaje'` (convertidos
según la altura de la ventana), y se ordenan de forma ascendente y se
deduplican automáticamente:

```xml
<lh-floating-panel anchors="{{[100, 300, 500]}}" model-value="{{index}}"></lh-floating-panel>
<lh-floating-panel anchors="{{['25%', '50%']}}" model-value="{{index}}"></lh-floating-panel>
```

## Eventos de arrastre y altura

- `heightChange` (`detail: { height }`): cambio de altura durante el arrastre y
  en la adsorción al soltar;
- `change` (`detail: { index }`): cambio de punto tras la adsorción al soltar;
- `update:modelValue`: reescritura controlada emitida al mismo tiempo que
  `change` (no se puede enlazar en AXML; consulta el registro de diferencia de
  plataforma anterior).

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  model-value="{{index}}"
  onChange="onChange"
  onHeightChange="onHeightChange"
></lh-floating-panel>
```

## Slot de cabecera

El slot `header` renderiza por defecto la barra de agarre (`__handle`) y se
puede personalizar:

```xml
<lh-floating-panel anchors="{{anchors}}" model-value="{{index}}">
  <view slot="header" class="my-header">Arrástrame</view>
  <view>Contenido del panel</view>
</lh-floating-panel>
```

## Arrastre del área de contenido y zona segura

Con `content-draggable=false` solo se puede arrastrar desde la cabecera (el área
de contenido conserva el desplazamiento nativo); con
`safe-area-inset-bottom=false` se desactiva el espacio de seguridad inferior:

```xml
<lh-floating-panel
  anchors="{{anchors}}"
  content-draggable="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-floating-panel>
```

## Deshabilitado

```xml
<lh-floating-panel anchors="{{anchors}}" disabled="{{true}}"></lh-floating-panel>
```

## Accesibilidad

Nodo raíz `aria-role="region"` + `aria-label`; el nombre accesible usa la
semántica de respaldo de share `getFloatingPanelAria` («Panel flotante, punto
i / N»).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| anchors | Arreglo de alturas de adsorción (número en px o `'porcentaje'`; el arreglo vacío retrocede a `[60, '40%']`) | `(number \| string)[]` | `[]` |
| model-value | Índice del punto de adsorción actual (controlado) | `number` | `0` |
| content-draggable | El área de contenido se puede arrastrar (con false, solo se arrastra desde la cabecera) | `boolean` | `true` |
| safe-area-inset-bottom | Espacio de seguridad inferior | `boolean` | `true` |
| disabled | Deshabilita el arrastre | `boolean` | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:modelValue | Reescritura controlada (no se puede enlazar en AXML, diferencia registrada; se emite al mismo tiempo que change) | `{ index: number }` |
| change | Cambio de punto tras la adsorción al soltar (se recomienda enlazarlo) | `{ index: number }` |
| heightChange | Cambio de la altura del panel (arrastre + adsorción) | `{ height: number }` |

## Slots

| Slot | Descripción | Contenido predeterminado |
| --- | --- | --- |
| default | Contenido del panel | Ninguno |
| header | Zona de arrastre de la cabecera | Barra de agarre `__handle` |
