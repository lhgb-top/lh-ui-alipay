# Progreso circular

Progreso anular: un lienzo `<canvas type="2d">` alberga el círculo de la
pista y el arco de progreso (dibujado directamente por las funciones puras
`drawCircleTrack` / `drawCircleArc` de share; la geometría y la conversión de
ángulos comparten origen con la plataforma web); el texto se superpone en el
centro del anillo con un `view` de posicionamiento absoluto. Componente
puramente controlado, sin eventos.

> **Diferencias de plataforma (registradas)**: las plantillas del miniprograma
> no soportan SVG (las formas `__svg` / `__track` / `__arc` de share están
> orientadas a la plataforma web); esta plataforma consume la misma conversión
> geométrica mediante canvas 2d; la cadena de obtención del contexto del
> canvas sigue la de lh-chart de este repositorio
> (`SelectorQuery.fields({ node: true })`). El `strokeStyle` de canvas 2d no
> interpreta `var(--lh-*)`: cuando no se pasan explícitamente `color` /
> `track-color`, se usan constantes de respaldo de la misma fuente que los
> tokens claros (en modo oscuro, el color del arco de canvas no conmuta con
> `.dark`; para un arco oscuro, pasa `color` explícitamente), con el mismo
> criterio registrado que la forma circle de lh-progress. `format` es una prop de función; el
> miniprograma no soporta el enlace de datos de funciones, por lo que en la
> plataforma siempre vale null y el texto se fija en porcentaje entero.

## Uso básico

`model-value` controlado (0-100, con clamp automático):

```xml
<lh-circle-progress model-value="{{50}}" />
```

## Tamaño y anchura de trazo

`size` es el diámetro del anillo (px); `stroke-width` es la anchura del
trazo (px):

```xml
<lh-circle-progress model-value="{{70}}" size="{{80}}" />
<lh-circle-progress model-value="{{70}}" size="{{160}}" stroke-width="{{14}}" />
```

## Color personalizado

`color` admite una cadena de color sólido o un array de colores degradados
(los extremos del array sirven como puntos final e inicial del degradado);
`track-color` es el color de la pista:

```xml
<lh-circle-progress model-value="{{60}}" color="#B23A3A" />
<lh-circle-progress model-value="{{75}}" color="{{['#2B4C7C', '#C4A35A']}}" />
<lh-circle-progress model-value="{{45}}" color="#5B8C5A" track-color="#EEE9E2" />
```

## Dirección y ángulo inicial

`clockwise` (predeterminado true) controla la dirección de avance del arco;
`start-angle` es el ángulo inicial (grados; 0 = dirección de las 12 en punto,
creciente en el sentido de las agujas del reloj):

```xml
<lh-circle-progress model-value="{{65}}" clockwise="{{false}}" />
<lh-circle-progress model-value="{{65}}" start-angle="{{90}}" />
```

## Forma de los extremos y ocultación del texto

`linecap` es la forma de los extremos del trazo (`round` / `butt` /
`square`, predeterminado round); `show-text` desactiva el texto
predeterminado dentro del anillo (la clase raíz añade `--no-text`):

```xml
<lh-circle-progress model-value="{{55}}" linecap="butt" />
<lh-circle-progress model-value="{{55}}" show-text="{{false}}" />
```

## Accesibilidad

El nodo raíz lleva `aria-role="progressbar"` + la semántica de rango de
valores `aria-valuenow / aria-valuemin / aria-valuemax`; `label` proporciona
un nombre accesible personalizado:

```xml
<lh-circle-progress model-value="{{80}}" label="Progreso de carga del archivo" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Porcentaje de progreso 0-100 (controlado, con clamp automático) | `number` | `0` |
| size | Tamaño del anillo en px (diámetro) | `number` | `120` |
| stroke-width | Anchura del trazo en px | `number` | `6` |
| color | Color del progreso: color sólido o array de colores degradados | `string \| string[]` | `''` |
| track-color | Color de la pista | `string` | `''` |
| clockwise | Sentido de las agujas del reloj | `boolean` | `true` |
| start-angle | Ángulo inicial (grados; 0 = dirección de las 12 en punto) | `number` | `0` |
| show-text | Muestra el texto de porcentaje predeterminado | `boolean` | `true` |
| format | Formateador del texto (la plataforma no soporta props de función; puesto reservado) | `null` | `null` |
| linecap | Forma de los extremos del trazo | `'butt' \| 'round' \| 'square'` | `'round'` |
| label | Nombre accesible | `string` | `''` |

## Sin eventos

Este componente es puramente de visualización controlada y no emite eventos.
