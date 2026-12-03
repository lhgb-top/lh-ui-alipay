# Marca de agua

Marca de agua: capa en mosaico que cubre el contenido protegido
(`pointer-events:none` + anti-selección). Dos modos: texto e imagen.

> **Diferencia de plataforma (registrada)**: en este extremo se unifica la forma
> de **mosaico en cuadrícula CSS** (mismo criterio que uniapp / wxapp, sin
> canvas tile): se disponen vistas en celdas de cuadrícula + rotate con
> transform; la conversión de la posición del mosaico la realiza la función pura
> `layoutWatermarkCells` de share core, y el tamaño del contenedor se mide en el
> ámbito del componente con createSelectorQuery; los tres extremos web usan un
> mosaico de fondo canvas dataURL.

## Uso básico

```xml
<lh-watermark content="familia lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Contenido protegido: la marca de agua se superpone sobre esta zona sin bloquear la interacción.</text>
  </view>
</lh-watermark>
```

## Marca de agua de imagen y pantalla completa

`image` tiene prioridad sobre `content`; `fullscreen` cubre la ventana gráfica
(posicionamiento fixed):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Texto de la marca de agua (varias líneas separadas con `\n`); solo es efectivo si no se pasa image | `string` | `''` |
| image | Dirección de la imagen de la marca de agua; al pasarla, tiene prioridad sobre content | `string` | `''` |
| opacity | Opacidad global (0-1) | `number` | `0.15` |
| rotate | Ángulo de rotación de la celda del mosaico | `number` | `-22` |
| gap-x | Espaciado horizontal px | `number` | `100` |
| gap-y | Espaciado vertical px (si no se pasa, toma gap-x) | `number` | — |
| font-size | Tamaño de fuente del texto px (si no se pasa, toma el token watermark.fontSize) | `number` | — |
| font-color | Color del texto (si no se pasa, toma el token color.text.primary) | `string` | — |
| z-index | Jerarquía de la capa de la marca de agua (si no se pasa, toma zIndex.normal) | `number` | — |
| fullscreen | true cubre toda la pantalla; false se posiciona de forma absoluta respecto al padre posicionado más cercano | `boolean` | `false` |
| disabled | Desactiva la marca de agua (no se renderiza la capa) | `boolean` | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido protegido (la marca de agua se superpone sobre él) |

## Accesibilidad

La capa de la marca de agua lleva `aria-hidden="true"`; el nodo raíz lleva
`aria-role="region"` + `aria-label`.
