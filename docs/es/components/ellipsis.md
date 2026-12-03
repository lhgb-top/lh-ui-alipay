# Elipsis

Omisión de texto: se prioriza el `line-clamp` CSS multilínea (el número de
líneas lo controla la variable CSS `--lh-ellipsis-rows`), y `position="middle"`
usa el truncado JS (`truncateMiddle`, idéntico en todos los extremos). Da
servicio a escenarios de expansión / contracción, omisión central y action
personalizado (la omisión pura de una sola línea sigue usando el ellipsis del
componente Text).

> **Diferencia de plataforma (registrada)**: este extremo no tiene
> especialización de plataforma: la posición end usa `-webkit-line-clamp`
> admitido por ACSS, y la posición middle usa el truncado JS `truncateMiddle`
> de share core; el truncado y el cálculo de estado reutilizan por completo las
> funciones puras de share core.

## Uso básico

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Expansión controlada

Si se pasa el prop `expanded`, el componente es controlado; el evento `change`
se dispara en cada pulsación de action, y quien lo usa puede reescribir
`expanded` a partir de ello:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  onChange="onEllipsisChange"
/>
```

> **Diferencia de enlace de eventos (registrada)**: el enlace de eventos de los
> componentes personalizados de Alipay usa los atributos `onChange` /
> `onClickaction` (`on` + nombre del evento en camelCase, en lugar del
> `bind:change` de WeChat); el parámetro se toma de `e.detail.expanded`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto | `string` | `''` |
| rows | Número de líneas visibles al contraer (>= 1; los valores no válidos se normalizan a 1) | `number` | `1` |
| expandable | Renderiza el action de expandir / contraer | `boolean` | `false` |
| expanded | Estado de expansión (controlado; si no se pasa, se gestiona internamente) | `boolean` | — |
| action-text | Texto del action (si no se pasa, se aplican los valores i18n ellipsis.expand / collapse) | `string` | `''` |
| position | Posición del truncado: end usa line-clamp CSS; middle usa el truncado JS de una sola línea | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Etiqueta de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio del estado de expansión (en cada pulsación de action) | `{ expanded: boolean }` |
| clickaction | Pulsación del action (se dispara al mismo tiempo que change) | `{}` |

## Accesibilidad

El action es un nodo `text` independiente (`aria-role="button"`), y
`aria-expanded` se sincroniza con el estado de expansión; el nodo raíz usa
`aria-role="text"` + `aria-label`, que por defecto toma el resumen de los
primeros 40 caracteres del contenido.
