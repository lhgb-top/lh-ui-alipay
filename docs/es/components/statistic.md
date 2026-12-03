# Estadística

Estructura de título + valor con prefijo / valor / sufijo; la precisión y el separador
de miles se precalculan en la capa logic como cadena (las plantillas no pueden hacerlo).

> Diferencias del dispositivo: el anuncio de cambios de valor con `aria-live="polite"`
> no se ha probado en view de miniprograma, por lo que no se incluye; los números muy
> grandes se pasan como cadena (cuando `value` es string no pasa por Number y no pierde
> precisión).

<div class="sim-frame">
  <div style="padding: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-statistic">
      <div class="lh-statistic__title">Ventas del mes</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__value">92,860</div>
      </div>
    </div>
    <div class="lh-statistic">
      <div class="lh-statistic__title">Saldo de la cuenta</div>
      <div class="lh-statistic__content">
        <div class="lh-statistic__prefix">¥</div>
        <div class="lh-statistic__value">8,888</div>
        <div class="lh-statistic__suffix">yuan</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-statistic title="Ventas del mes" value="{{92860}}"></lh-statistic>
```

## Precisión y separador de miles

```xml
<lh-statistic title="Ticket medio" value="{{129.5}}" precision="{{2}}"></lh-statistic>
<lh-statistic title="Sin agrupar" value="{{1234567}}" separator=""></lh-statistic>
```

`precision` se sanea con la función `safePrecision` de share al rango [0, 100];
`separator` vacío significa sin agrupación.

## Prefijo / sufijo

```xml
<lh-statistic title="Saldo de la cuenta" value="{{8888}}" prefix="¥" suffix="yuan"></lh-statistic>
```

## Números muy grandes

```xml
<lh-statistic title="Estimación de estrellas" value="100000000000000000000"></lh-statistic>
```

Un value en cadena pasa por la ruta de formato de cadenas de share, sin pérdida de
precisión.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título (la línea sobre el valor) | string | `''` |
| value | Valor estadístico (number o cadena de dígitos; la cadena soporta números muy grandes) | string / number | `0` |
| precision | Número de decimales (saneado a [0, 100]) | number | `0` |
| separator | Separador de miles (cadena vacía: sin agrupación) | string | `,` |
| prefix | Prefijo (p. ej., el símbolo de moneda ¥) | string | `''` |
| suffix | Sufijo (p. ej., la unidad yuan) | string | `''` |

## Events

El componente es puramente de visualización, no emite eventos.
