# Código QR

Código QR: el lienzo `<canvas type="2d">` soporta el dibujo puro de share core
con `encodeQrcode` → `drawQrcodeToCanvas` (la fuente única de la codificación /
corrección de errores / selección óptima de máscara es homóloga a la del lado
web); el ancho y alto del canvas = `size` px, y el lado del píxel de cada módulo
= `size / (número de módulos por lado + las dos zonas de silencio)`. Componente
puramente de visualización, sin eventos.

> **Diferencia de plataforma (registrada)**: las plantillas del miniprograma no
> admiten SVG (la forma `__svg` de share está orientada al lado web); este
> extremo consume la misma matriz de codificación mediante canvas 2d; la cadena
> para obtener el contexto del canvas coincide con lh-chart /
> lh-circle-progress de este repositorio (`SelectorQuery.fields({ node: true })`).
> El `fillStyle` de canvas 2d no resuelve `var(--lh-*)`: cuando no se transmite
> `color` / `bg-color` de forma explícita, se recurre a constantes de respaldo
> homólogas de los tokens del tema claro (en modo oscuro, el color del código
> del canvas no cambia con `.dark`; para un código en modo oscuro, transmite
> `color` explícitamente). `mask` es un parámetro interno de selección óptima
> de share; no se expone en la superficie de props y en el extremo se mantiene
> la selección óptima automática.

## Uso básico

`value` es el texto a codificar (UTF-8; admite caracteres chinos):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" />
```

## Tamaño

`size` es el lado del lienzo (px):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" size="{{200}}" />
```

## Nivel de corrección de errores

`level` es `L` / `M` / `Q` / `H` (`M` por defecto); cuanto mayor sea el nivel,
mayor será la capacidad de corrección de errores y es posible que la versión
necesaria para el mismo texto sea mayor:

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" level="H" />
```

## Versión y zona de silencio especificadas

`version` es 1-40 (0 = selección automática de la versión más pequeña que pueda
contenerlo); `margin` es el número de módulos de la zona de silencio (4 por
defecto):

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" version="{{5}}" />
<lh-qrcode value="https://lh-ui.dev/alipay" margin="{{8}}" />
```

## Color de primer plano / de fondo personalizado

```xml
<lh-qrcode value="https://lh-ui.dev/alipay" color="#B23A3A" />
<lh-qrcode value="https://lh-ui.dev/alipay" color="#2B4C7C" bg-color="#F3EDE2" />
```

## Degradación por exceso de capacidad

Cuando el texto supera la capacidad de v40-`level` (p. ej., 2000 o más bytes),
`encodeQrcode` lanza un error y la capa del componente lo vigila con try/catch
y degrada al estado vacío: aviso `console.warn` + lienzo limpiado, sin bloquear
el renderizado de la página.

## Accesibilidad

El nodo raíz lleva `aria-role="img"` + `aria-label`; `label` proporciona el
nombre accesible personalizado; si no se transmite, se toma como respaldo
semántico un `value` truncado (los primeros 32 caracteres + puntos
suspensivos):

```xml
<lh-qrcode value="{{payUrl}}" label="Código QR de pago" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Texto a codificar (UTF-8; cadena vacía = estado vacío y lienzo limpiado) | `string` | `''` |
| level | Nivel de corrección de errores | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Versión 1-40 (0 = automática) | `number` | `0` |
| margin | Número de módulos de la zona de silencio | `number` | `4` |
| color | Color de primer plano (de los módulos) | `string` | `''` |
| bg-color | Color de fondo | `string` | `''` |
| size | Lado del lienzo en px | `number` | `120` |
| label | Nombre accesible | `string` | `''` |

## Sin eventos

Este componente es puramente de visualización y no emite eventos.
