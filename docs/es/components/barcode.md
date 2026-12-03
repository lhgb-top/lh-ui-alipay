# Código de barras

Código de barras unidimensional: el lienzo `<canvas type="2d">` soporta el
dibujo puro de share core con `encodeBarcode` → `drawBarcodeToCanvas`
(selección automática del subconjunto CODE128 A/B/C; el dígito de control de
EAN-13 comparte fuente con el lado web); el ancho del lienzo toma el ancho
real medido del contenedor raíz (longitud del módulo de barra = ancho / número
total de módulos); los dígitos legibles son un nodo `<text>` independiente.
Componente puramente de visualización, sin eventos.

> **Diferencias de plataforma (registradas)**: la forma `__svg` de share está
> orientada al lado web; esta plataforma consume la misma matriz de módulos
> mediante canvas 2d; la cadena para obtener el contexto del canvas coincide
> con lh-qrcode de este repositorio (`SelectorQuery.fields({ node: true })` +
> dpr + `ctx.scale`). El `fillStyle` de canvas 2d no resuelve `var(--lh-*)`:
> cuando no se transmite `color` / `bg-color` de forma explícita, se recurre a
> constantes de respaldo homólogas de los tokens del tema claro (en modo
> oscuro, el color del código del canvas no cambia con `.dark`; para un código
> en modo oscuro, transmita `color` explícitamente). Si la medición del
> contenedor raíz falla (sin consulta o ancho 0), se recurre a la forma de
> ancho fijo (`modules × 2px / módulo`).

## Uso básico

`value` es el texto a codificar (CODE128 solo admite ASCII):

```xml
<lh-barcode value="lh-ui-alipay" />
```

## EAN-13

`type="EAN13"`: `value` es un número de 12 o 13 dígitos; con 12 dígitos se
calcula y añade automáticamente el dígito de control; si con 13 dígitos no
pasa la validación, se degrada a estado vacío (`console.warn` + lienzo
limpiado):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Altura de barra y zona de silencio

`height` es la altura de la barra en px (64 por defecto); `margin` es el
número de módulos de las zonas de silencio laterales (10 por defecto):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Dígitos legibles

`show-text` es `false` por defecto; al activarlo, se renderizan los dígitos
en fuente monoespaciada debajo del lienzo (en EAN-13, 13 dígitos incluido el
de control; en CODE128, el texto original):

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Color de primer plano / de fondo personalizado

```xml
<lh-barcode value="lh-ui" color="#B23A3A" />
<lh-barcode value="lh-ui" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Degradación ante entradas no válidas

Cuando CODE128 contiene caracteres no ASCII (como el chino) o la validación
de EAN-13 no pasa, `encodeBarcode` lanza un error (contrato de share) y la
capa del componente lo protege y degrada a estado vacío: alerta `console.warn`
+ lienzo limpiado, sin bloquear el renderizado de la página.

## Accesibilidad

El nodo raíz lleva `aria-role="img"` + `aria-label`; si el valor del código
supera los 32 caracteres, se trunca y se añaden puntos suspensivos; si está
vacío, se toma el respaldo semántico de «Código de barras» de locales.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Contenido a codificar (en EAN-13, un número de 12/13 dígitos) | `string` | `''` |
| type | Sistema de codificación | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Altura de la barra en px | `number` | `64` |
| margin | Número de módulos de las zonas de silencio laterales | `number` | `10` |
| color | Color de primer plano (de las franjas) | `string` | `''` |
| bg-color | Color de fondo | `string` | `''` |
| show-text | Dígitos legibles en la parte inferior | `boolean` | `false` |

## Sin eventos

Este componente es puramente de visualización y no emite eventos.
