# Hoja de acciones

Menú de acciones en tarjeta redondeada en la parte inferior: lista `items`
(los elementos adyacentes con el mismo `group` forman un grupo; admite
deshabilitados y color personalizado / color de peligro), título superior,
botón de cancelar inferior. La visibilidad se controla con `model-value`
(mismo criterio que dialog); la máscara es una capa fixed en línea (los
estilos de share solo dibujan el panel; la máscara corre a cargo del sistema
overlay de cada plataforma); las animaciones de entrada y salida se basan en
el modificador `--visible` (transform translateY). La agrupación, el
deshabilitado, la decisión de cierre por máscara y los nombres de clase
provienen de funciones puras de share core.

> **Diferencias de plataforma (registradas)**: el nombre de evento con dos
> puntos `update:modelValue` no se puede vincular en AXML con la forma `on` +
> camelCase (registro existente en este repositorio); el componente sigue
> invocando `triggerEvent('update:modelValue')` para mantener el contrato de
> nombres de evento de las seis plataformas. **En esta plataforma se
> recomienda vincular `onSelect` / `onCancel` y reescribir `model-value` de
> forma controlada** (véase el ejemplo más abajo); el cierre por máscara solo
> pasa por `update:modelValue`; si es necesario, se puede desactivar
> `close-on-click-mask` y cerrar de forma controlada con el botón de
> cancelar.
> `cancel-text` tiene tres estados: no transmitido = se renderiza el botón
> de cancelar (el texto procede del respaldo de locales); cadena vacía = se
> oculta.

## Uso básico

```xml
<lh-action-sheet
  items="{{items}}"
  model-value="{{visible}}"
  onSelect="onSelect"
  onCancel="onCancel"
></lh-action-sheet>
<lh-button type="primary" onTap="onOpen">Abrir panel</lh-button>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Tomar foto', group: 'capture' },
      { name: 'Elegir del álbum', group: 'capture' },
      { name: 'Eliminar', color: 'danger' },
    ],
  },
  onOpen() {
    this.setData({ visible: true })
  },
  onSelect(e) {
    this.setData({ visible: false })
    my.showToast({ content: `Seleccionado ${e.detail.name}` })
  },
  onCancel() {
    this.setData({ visible: false })
  },
})
```

## Título y descripción secundaria

```ts
items: [
  { name: 'Guardar localmente', subname: 'Descargar la imagen original al álbum' },
]
```

```xml
<lh-action-sheet title="Seleccionar acción" items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
```

## Agrupación

Los elementos adyacentes con el mismo `group` forman un grupo (la línea
separadora entre grupos corre a cargo de los estilos); los elementos
adyacentes sin `group` se incorporan al mismo grupo por defecto.

## Deshabilitado y color personalizado

`disabled` se muestra en gris y no es pulsable; `color: 'danger'` utiliza el
color de peligro; cualquier otro valor de color no vacío se aplica como color
en línea:

```ts
items: [
  { name: 'Vaciar registro', color: 'danger' },
  { name: 'Exportar como imagen', color: '#2B4C7C' },
  { name: 'Próximamente', disabled: true },
]
```

## Botón de cancelar

Cuando no se transmite `cancel-text` se renderiza el botón de cancelar (el
texto procede de locales, modificable en el paquete de idioma); si se
transmite una cadena vacía, se oculta:

```xml
<lh-action-sheet items="{{items}}" model-value="{{visible}}"></lh-action-sheet>
<lh-action-sheet items="{{items}}" model-value="{{visible}}" cancel-text=""></lh-action-sheet>
```

## Máscara y área segura

`close-on-click-mask` es `true` por defecto (al pulsar la máscara se cierra
vía `update:modelValue`); `safe-area-inset-bottom` es `true` por defecto. La
propagación del desplazamiento se intercepta con `catchTouchMove`.

## Accesibilidad

El nodo raíz lleva `aria-role="dialog"` + `aria-label` (primero el título; en
caso contrario, el identificador de respaldo de share).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Visibilidad (controlada) | `boolean` | `false` |
| items | Lista de acciones | `LhActionSheetItem[]` | `[]` |
| title | Título superior | `string` | `''` |
| cancel-text | Texto del botón de cancelar (cadena vacía lo oculta) | `string` | `undefined` |
| close-on-click-mask | Cierra al pulsar la máscara | `boolean` | `true` |
| safe-area-inset-bottom | Relleno del área segura inferior | `boolean` | `true` |

### LhActionSheetItem

| Campo | Descripción | Tipo |
| --- | --- | --- |
| name | Nombre mostrado | `string` |
| subname | Descripción secundaria (texto gris de la segunda línea) | `string` |
| disabled | Deshabilita el elemento (en gris, no pulsable) | `boolean` |
| color | Color del texto (`'danger'` utiliza el color de peligro; otros valores, color en línea) | `string` |
| group | Clave de agrupación (los elementos adyacentes con la misma clave forman un grupo) | `string` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:modelValue | Reescritura controlada (no se puede vincular en AXML; diferencia registrada) | `{ visible: boolean }` |
| select | Pulsación sobre un elemento habilitado (vinculación recomendada: reescribir para ocultar + lógica de negocio) | `{ index: number, name: string }` |
| cancel | Pulsación del botón de cancelar | Ninguno |
