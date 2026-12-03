# Vista previa de imagen

Vista previa de imagen: **degradada a una capa fina sobre la API nativa**; este
extremo no dibuja su propia máscara / capa de imagen / zona de gestos: el zoom y
el deslizamiento se obtienen gratis de la capacidad nativa `my.previewImage`. El
componente en sí solo aloja el slot default (envoltorio del disparador) + los
métodos `open` / `close`, y su superficie API está alineada con el contrato de
los seis extremos.

> **Diferencia de plataforma (registrada)**: los tres extremos web dibujan su
> propia vista previa (portal + gestos), y los tres extremos de miniprograma se
> degradan a una capa fina nativa `previewImage` (share core es la misma fuente
> única del cálculo de índices). El parámetro `current` de `my.previewImage` de
> Alipay es un **índice de urls (number)** y no una cadena URL como en WeChat
> (el índice de `open(index)` de este extremo se normaliza con
> `resolveImagePreviewIndex` de share y se pasa directamente). Retrollamadas
> `success` / `fail`: success → reescribe `model-value` y emite el evento
> `change`; fail → alarma silenciosa de respaldo (el momento de activación de
> las retrollamadas se verifica empíricamente con las DevTools de Alipay, R3).
> `close()` es una diferencia del extremo: Alipay no tiene una interfaz de
> programación para cerrar la vista previa nativa, por lo que `close()` solo
> establece `model-value = -1` y emite el evento `close`. `show-index` /
> `show-close` / `close-on-press-overlay` / `swipe-duration` / `min-zoom` /
> `max-zoom` son **props de marcador de posición**: se declaran para alinear la
> superficie API de los seis extremos, la vista previa nativa no las consume y
> se registra que no surten efecto.

## Uso básico

El componente envuelve el disparador (slot default), y los métodos invocan la
vista previa nativa:

```xml
<lh-image-preview
  id="preview"
  images="{{images}}"
  model-value="{{current}}"
  onChange="onChange"
  onClose="onCloseEvent"
>
  <lh-button size="small" onTap="onOpenFirst">Vista previa de la imagen</lh-button>
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg', 'c.jpg'], current: -1 },
  onOpenFirst() {
    this.selectComponent('#preview').open(0)
  },
  onChange(e) {
    this.setData({ current: e.detail.index })
  },
  onCloseEvent() {
    this.setData({ current: -1 })
  },
})
```

## Especificar el índice inicial

El índice de `open(index)` se normaliza con `resolveImagePreviewIndex` de share:
con `loop=true` (predeterminado), los índices fuera de rango se envuelven en
módulo según el total (incluidos los negativos); con `loop=false` se limitan a
la primera / última imagen:

```ts
this.selectComponent('#preview').open(2) // abrir desde la 3.ª imagen
this.selectComponent('#preview').open(4) // 3 imágenes: con loop se envuelve al índice 1; sin loop, se limita a la última
```

## Cerrar

```ts
this.selectComponent('#preview').close()
```

Diferencia del extremo: Alipay no tiene una API nativa de cierre, por lo que
`close()` solo reescribe el estado controlado (`model-value = -1`) y emite el
evento `close`; el registro se encuentra en los comentarios de cabecera del
componente.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| images | Lista de direcciones de las imágenes | `string[]` | `[]` |
| model-value | Índice actual (controlado; -1 = cerrado) | `number` | `-1` |
| loop | Paginación circular | `boolean` | `true` |
| show-index | Muestra el indicador de índice (marcador de posición; la vista previa nativa no lo consume) | `boolean` | `true` |
| swipe-duration | Duración de la animación de deslizamiento en ms (marcador de posición; la vista previa nativa no la consume) | `number` | `300` |
| close-on-press-overlay | Se cierra al pulsar la máscara (marcador de posición; la vista previa nativa no lo consume) | `boolean` | `true` |
| show-close | Muestra el botón de cierre (marcador de posición; la vista previa nativa no lo consume) | `boolean` | `true` |
| min-zoom | Límite inferior del zoom con dos dedos (marcador de posición; la vista previa nativa gestiona el zoom) | `number` | `1` |
| max-zoom | Límite superior del zoom con dos dedos (marcador de posición; la vista previa nativa gestiona el zoom) | `number` | `3` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Se dispara cuando la vista previa nativa se invoca correctamente (ruta de éxito de open) | `{ index: number }` |
| close | Se dispara al llamar a `close()` | `{}` |

## Métodos

Se obtiene la instancia del componente mediante `selectComponent` y se invocan:

| Método | Descripción | Parámetros |
| --- | --- | --- |
| open | Invoca la vista previa nativa; el índice se normaliza (0 por defecto; con loop se envuelve / sin loop se limita) y luego se llama a `my.previewImage`; si tiene éxito, reescribe `model-value` y emite `change` | `index?: number` |
| close | Cierre (diferencia del extremo: no hay API nativa de cierre; establece `model-value = -1` y emite `close`) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Envoltorio del disparador (la lógica de la pulsación la enlaza quien lo usa; el componente no la intercepta) |
