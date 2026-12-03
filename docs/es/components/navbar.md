# Barra de navegación superior

Barra semántica de navegación a nivel de aplicación: título centrado + zonas
de acción a izquierda y derecha (basta con texto o icono para que se
renderice), 44px de alto (alineada con el token navbar del linaje nativo);
con `fixed` se fija arriba (z-index 1000, por debajo de floating-panel y de
la pila de capas flotantes) + bloque de reserva para evitar el hundimiento.
La determinación de la existencia de la navegación, los nombres de clase y
las etiquetas de accesibilidad pasan por las funciones puras de share core.

> **Diferencia de plataforma (registrada)**: `placeholder` tiene una
> semántica de tres estados «por defecto sigue a fixed»; en el miniprograma
> las propiedades Boolean no tienen el valor undefined, de modo que se
> declara como tipo arbitrario (`type: null`): si no se pasa, sigue a
> `fixed`; explícitamente `false` desactiva la reserva. Los iconos van por
> clases semánticas de iconfont (`lh-iconfont lh-iconfont--{{name}}`); el
> nombre de lectura de pantalla del botón izquierdo con solo icono toma el
> respaldo «Atrás» de los locales de share. Los eventos `left-click` /
> `right-click` se enlazan en AXML como `onLeftClick` / `onRightClick`
> (nombre de evento con guion → enlace en camelCase).

## Uso básico

```xml
<lh-navbar title="Detalles del pedido" left-text="Atrás" left-icon="left" onLeftClick="onBack"></lh-navbar>
```

## Fijado arriba + espacio de reserva

Al fijar con `fixed`, por defecto se renderiza un bloque de reserva de 44px
(`placeholder`, si no se pasa, sigue a `fixed`); si la disposición ya trae su
propio espacio de reserva, se puede desactivar explícitamente:

```xml
<lh-navbar title="Inicio" fixed="{{true}}"></lh-navbar>
<lh-navbar title="Inicio" fixed="{{true}}" placeholder="{{false}}"></lh-navbar>
```

## Zona de acción derecha

El texto y el icono pueden mostrarse a la vez:

```xml
<lh-navbar title="Ajustes" right-text="Más" right-icon="more" onRightClick="onMore"></lh-navbar>
```

## Sin borde

`bordered` está a `true` por defecto (línea de separación inferior); pasa
`false` para eliminarla:

```xml
<lh-navbar title="Navegación limpia" bordered="{{false}}"></lh-navbar>
```

## Accesibilidad

El nodo raíz lleva `aria-role="nav"` + `aria-label` (primero `title`; de lo
contrario, el identificador de respaldo de share); el botón izquierdo con
solo icono lleva además `aria-label` (primero `left-text`; de lo contrario,
«Atrás» de los locales).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título central | `string` | `''` |
| left-text | Texto del botón izquierdo (puede mostrarse a la vez que left-icon) | `string` | `''` |
| left-icon | Nombre del icono izquierdo | `string` | `''` |
| right-text | Texto del botón derecho (puede mostrarse a la vez que right-icon) | `string` | `''` |
| right-icon | Nombre del icono derecho | `string` | `''` |
| bordered | Línea de separación inferior | `boolean` | `true` |
| fixed | Fijado arriba | `boolean` | `false` |
| placeholder | Espacio de reserva con fixed para evitar el hundimiento (si no se pasa, sigue a fixed) | `boolean` | `undefined` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| left-click | Pulsación de la zona izquierda (no se emite si la zona izquierda no está renderizada) | Ninguno |
| right-click | Pulsación de la zona derecha (no se emite si la zona derecha no está renderizada) | Ninguno |
