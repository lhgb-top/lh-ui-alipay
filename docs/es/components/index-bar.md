# Barra de índice

Barra de índice estilo libreta de contactos: índice alfabético a la derecha +
posicionamiento por anclas de grupo. El cálculo de activación del scroll-spy
(`resolveActiveIndex`) y el cálculo táctil (`hitIndexBar`) consumen
íntegramente la lógica pura de `@lh-ui/share/lib/core/index-bar/logic`. En
este extremo, el portador del desplazamiento es el scroll-view renderizado por
el propio componente (`scroll-into-view` para el posicionamiento por anclas +
`onScroll` para accionar el scroll-spy; la medición de los anclajes se hace
con createSelectorQuery en el ámbito del componente).

> **Diferencia de plataforma (registrada)**: en este extremo los eventos van
> en camelCase (onScroll / onSelect / onTap), el posicionamiento por anclas se
> unifica con scroll-into-view y la medición de los anclajes se hace con
> createSelectorQuery (ámbito del componente); los tres extremos web usan
> DOM scrollTo; para wxapp, véase su documentación.

## Uso básico

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" onSelect="onSelect">
  <lh-index-bar-group a:for="{{['A', 'B', 'C']}}" a:key="*this" index="{{item}}">
    <lh-index-bar-item a:for="{{groups[item]}}" a:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Color de resaltado personalizado

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>甲一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>乙一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>丙一</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index-list | Arreglo de ítems de índice (si no se pasa, por defecto A-Z con 26 ítems; con un arreglo vacío no se renderiza la barra lateral) | `string[] \| null` | A-Z |
| sticky | El encabezado de grupo anclado se fija arriba (registrado: este extremo lo mantiene por CSS) | `boolean` | `true` |
| sticky-offset-top | Desplazamiento en px del fijado arriba (para reservar el hueco de la barra de navegación) | `number` | `0` |
| highlight-color | Color de resaltado del índice activo (si no se pasa, toma el token indexBar.highlightColor) | `string` | — |

## Events

| Evento | Descripción | Carga |
| --- | --- | --- |
| select | Pulsación / toque de un ítem del índice lateral | `{ index: string }` |

## Slots

| Slot | Descripción | Carga |
| --- | --- | --- |
| default | Contenido de los grupos (pares lh-index-bar-group / lh-index-bar-item) | — |
| item | Renderizado personalizado de los ítems de índice | `index` |

## Props de LhIndexBarGroup

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Clave de índice del grupo (debe alinearse con los ítems de indexList; obligatorio) | `string` | — |

## Props de LhIndexBarItem

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| disabled | Deshabilitado (con contraste reducido) | `boolean` | `false` |

## Accesibilidad

El nodo raíz lleva `aria-role="navigation"` + `aria-label="索引栏"`.
