# Firma

Lienzo de firma: `<canvas type="2d">` soporta el dibujo puro de share
core/signature (touch → normalización con `toSignaturePoint` → incremento
suavizado con `drawSmoothSegment`; al levantar el lápiz, `drawStroke` completa
el trazo; undo usa instantánea + `redrawSnapshot` para el redibujado completo).
Admite color de pluma / grosor de línea / color de fondo / línea guía / borrador
personalizados, con marcador de posición del estado vacío y semántica aria
completos.

> **Diferencias de plataforma (registradas)**: las plantillas del miniprograma
> no admiten lienzos DOM (la cadena de eventos pointer de share, orientada al
> lado web, no está disponible); este extremo consume las mismas funciones
> puras mediante canvas 2d; la cadena para obtener el contexto del canvas
> coincide con lh-chart / lh-circle-progress / lh-qrcode de este repositorio
> (`SelectorQuery.fields({ node: true })` + alineación de píxeles físicos con
> DPR). **Medición asíncrona del punto de aterrizaje**: `onTouchStart` mide las
> coordenadas de página del lienzo mediante `.fields({ rect: true })`; los
> frames de movimiento anteriores a la finalización de la medición no se
> procesan (tras el desplazamiento de la página la caché queda invalidada y el
> punto se vuelve a medir). **Limitación de toma de color del canvas**:
> `strokeStyle` no resuelve `var(--lh-*)`; cuando no se transmite `pen-color`
> de forma explícita, se recurre a la constante de respaldo homóloga del token
> del tema claro (en modo oscuro, el color de la pluma del canvas no cambia con
> `.dark`; para una pluma en modo oscuro, transmite `pen-color`
> explícitamente). **Diferencia de exportación**: en el lado web `toDataURL`
> devuelve el dataURL de forma síncrona; en el lado del miniprograma,
> `Canvas.toDataURL` depende de la capacidad del extremo (la forma del valor
> devuelto debe verificarse empíricamente con las DevTools, R3); la capa del
> componente es compatible con la doble ruta «cadena directa / Promise then» y
> devuelve el url uniformemente a través del evento `export`. **Degradación del
> borrador**: `eraser` se implementa mediante el borrado de la capa del
> componente con `globalCompositeOperation = 'destination-out'`; las
> instantáneas de share solo llevan puntos, no el modo de trazo, y al redibujar
> con undo se unifica el modo de composición según el **eraser actual**, de
> modo que los trazos históricos del borrador se redibujan como tinta normal
> (para una semántica de borrado exacta, vuelve a firmar tras `clear()`).

## Uso básico

```xml
<lh-signature
  id="signature"
  onStart="onStart"
  onSigning="onSigning"
  onEnd="onEnd"
></lh-signature>
```

Al posar el lápiz se dispara `start` (`detail: { x, y }` son coordenadas del
lienzo); durante el movimiento se dispara `signing` (mismo detail); al levantar
el lápiz se dispara `end`.

## Métodos

Los métodos del componente se invocan mediante `selectComponent`:

```ts
Page({
  onUndo() {
    this.selectComponent('#signature').undo() // deshace el último trazo
  },
  onClear() {
    this.selectComponent('#signature').clear() // limpia el lienzo
  },
  onExport() {
    // type es 'image/png' por defecto; quality es la calidad de compresión 0-1 (válida para jpeg)
    this.selectComponent('#signature').toDataURL('image/png', 0.92)
  },
})
```

El resultado de `toDataURL` se devuelve a través del evento `export` (registro
de la diferencia del extremo, consulta la indicación anterior):

```xml
<lh-signature id="signature" onExport="onExported"></lh-signature>
```

```ts
onExported(e) {
  // e.detail = { url: 'data:image/png;base64,…', type: 'image/png' }
  console.log(e.detail.url)
}
```

`isEmpty()` se usa para consultar si actualmente no hay trazos (criterio de la
instantánea + respaldo a nivel de píxel con `isCanvasBlank`).

## Línea guía y color de fondo

```xml
<lh-signature guideline="{{true}}"></lh-signature>
<lh-signature background-color="#F7F3EC" pen-color="#B23A3A" line-width="{{5}}"></lh-signature>
```

La línea guía es una línea discontinua horizontal situada en los dos tercios
inferiores del lienzo; el color de fondo rellena todo el lienzo (y sirve a la
vez como color base para la determinación del estado vacío).

## Deshabilitado y borrador

```xml
<lh-signature disabled="{{true}}"></lh-signature>
<lh-signature eraser="{{true}}"></lh-signature>
```

En el estado deshabilitado, la clase raíz añade `--disabled`
(`pointer-events: none` + griseado) y la pulsación del lápiz no dispara ningún
evento; en el estado de borrador se añade `--eraser` y se dibuja con el modo de
composición de borrado.

## Accesibilidad

El nodo raíz lleva `aria-role="img"` + `aria-label`; la semántica de los dos
estados vacío / no vacío la proporciona la capa logic («lienzo de firma, por
favor, firma» / «lienzo de firma, hay contenido firmado»); el texto del
marcador de posición del estado vacío pasa por la ruta del paquete de idiomas
(`signature.placeholder`, respaldo «Por favor, firma»; entra en vigor
automáticamente cuando share añade la clave).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| pen-color | Color de la pluma (si no se transmite, pasa por la constante de respaldo del canvas) | `string` | `''` |
| line-width | Grosor de la línea en px | `number` | `3` |
| background-color | Color de fondo (si no se transmite, el lienzo es transparente) | `string` | `''` |
| disabled | Deshabilita el dibujo | `boolean` | `false` |
| guideline | Línea guía de referencia | `boolean` | `false` |
| height | Altura del lienzo en px | `number` | `200` |
| eraser | Modo borrador (borra la trayectoria) | `boolean` | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| start | Posado del lápiz | `{ x: number, y: number }` |
| signing | En movimiento (alta frecuencia) | `{ x: number, y: number }` |
| end | Levantamiento del lápiz (el trazo entra en la instantánea) | `{}` |
| export | Devolución del resultado de `toDataURL` (diferencia del extremo) | `{ url: string, type: string }` |

## Métodos

| Método | Descripción | Parámetros |
| --- | --- | --- |
| toDataURL | Exporta el lienzo como dataURL; el resultado se devuelve mediante el evento `export` | `(type?: string, quality?: number)` |
| clear | Limpia el lienzo (instantánea a cero + redibujado de la base) | — |
| undo | Deshace el último trazo (desapila la instantánea + redibujado completo) | — |
| isEmpty | Si no hay trazos (devuelve `boolean`) | — |

## Slots

Sin slots (el lienzo es toda la vista).
