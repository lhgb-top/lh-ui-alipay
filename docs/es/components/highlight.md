# Resaltado

Resaltado de texto: según las palabras clave, el contenido se divide en
`segments` alternos de texto normal y segmentos coincidentes (el cálculo se hace
en la capa lógica, AXML no puede invocar funciones); los segmentos
coincidentes son nodos `text` con la clase `lh-highlight__mark`, y los segmentos
normales son nodos `text` puros. Admite varias palabras clave, normalización /
sensibilidad a mayúsculas, truncado del contenido y estilo de coincidencia
personalizado (cero divergencia visual con el `<mark>` de los tres extremos
web).

> **Diferencia de plataforma (registrada)**: este extremo no tiene
> especialización de plataforma: la división / los nombres de clase / las
> etiquetas de accesibilidad reutilizan por completo las funciones puras
> `splitByKeywords` / `getHighlightClassNames` / `getHighlightAria` de share
> core; los segmentos coincidentes se renderizan en bucle con nodos `text` (los
> tres extremos web usan `<mark>`).

## Uso básico

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" />
```

## Varias palabras clave

`keywords` admite la forma de arreglo; cuando varias palabras clave coinciden en
la misma posición, se toma la coincidencia más larga:

```xml
<lh-highlight content="{{longText}}" keywords="{{['dos linajes', 'ocho repositorios']}}" />
```

## Sensibilidad a mayúsculas

Por defecto se normalizan las mayúsculas y minúsculas (el segmento coincidente
muestra el texto original tal cual); al activar `case-sensitive` se aplica una
coincidencia estricta:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Estilo de coincidencia personalizado

`highlight-class` / `highlight-style` se transmiten al segmento coincidente (se
añaden después de la clase `lh-highlight__mark`):

```xml
<lh-highlight
  content="{{longText}}"
  keywords="dos linajes"
  highlight-class="custom-mark"
  highlight-style="color: #B87800;"
/>
```

## Truncado del contenido

`max-length` (>0) trunca primero el contenido y añade puntos suspensivos, y
luego divide (la posición de los puntos suspensivos es estable y no se desplaza
según la distribución de las palabras clave):

```xml
<lh-highlight content="{{longText}}" keywords="ocho repositorios" max-length="{{20}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto | `string` | `''` |
| keywords | Palabras clave de resaltado (cadena o arreglo) | `string \| string[]` | `[]` |
| case-sensitive | Sensible a mayúsculas (por defecto, coincidencia normalizada) | `boolean` | `false` |
| highlight-class | Nombre de clase personalizado del segmento coincidente (se añade a `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Estilo inline personalizado del segmento coincidente | `string` | `''` |
| max-length | Longitud máxima del contenido (>0: trunca y añade puntos suspensivos, y luego divide) | `number` | `null` |
| highlight-label | Etiqueta de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | `''` |

## Sin eventos

Este componente es de pura presentación y no emite eventos.

## Accesibilidad

Nodo raíz `aria-role="text"` + `aria-label`, que por defecto toma el resumen de
los primeros 40 caracteres del contenido; `highlight-label` tiene prioridad al
personalizarlo; cuando no hay ninguna coincidencia en todo el contenido, se
añade `--plain` a la clase raíz (sin ornamentación).
