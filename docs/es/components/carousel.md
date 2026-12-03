# Carrusel

Carrusel horizontal: encapsula el `swiper` nativo (sin gestos escritos a
mano), mapea autoplay / interval / circular + emisión unificada de change,
puntos indicadores dibujados a mano (bottom en flujo de documento / overlay
superpuesto). La matemática del índice de página consume
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Paisaje, primera página
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencias de plataforma (registradas)**: el AXML nativo de Alipay no
> dispone de slots con ámbito, por lo que el contenido de las páginas lo
> escribe directamente el usuario en el slot predeterminado en forma de
> `swiper-item` nativo (paso por valor); el número de páginas se pasa por
> `count` para los puntos indicadores dibujados a mano, a diferencia de las
> tres plataformas web, donde «múltiples hijos en el slot predeterminado
> cuentan las páginas automáticamente», y de uniapp, donde los items son
> controlados por datos. `show-arrow` es una forma propia del escritorio web
> y no se renderiza en esta plataforma; los eventos nativos del swiper van en
> camelCase `onChange`.

## Uso básico

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Primera página</view></swiper-item>
  <swiper-item><view class="page">Segunda página</view></swiper-item>
  <swiper-item><view class="page">Tercera página</view></swiper-item>
</lh-carousel>
```

## Carrusel automático y no circular

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Primera página</view></swiper-item>
  <swiper-item><view class="page">Segunda página</view></swiper-item>
  <swiper-item><view class="page">Tercera página</view></swiper-item>
</lh-carousel>
```

## Controlado (model-value)

El evento de reescritura va unificado por `bindChange` (criterio establecido
en este repositorio: el nombre de evento update:model-value con guion y dos
puntos no se puede enlazar en camelCase dentro de AXML).

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bindChange="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Índice de la página actual (controlado; si no se pasa, funciona de forma no controlada) | `number` | — |
| count | Número de páginas (para los puntos indicadores dibujados a mano; el contenido de las páginas se escribe directamente como swiper-item en el slot predeterminado) | `number` | `0` |
| autoplay | Intervalo de carrusel automático en ms (0 / no pasar = sin automático) | `number` | `0` |
| loop | Bucle circular (mapea el circular del swiper) | `boolean` | `true` |
| indicator | Forma del indicador | `"dots" \| "none"` | `'dots'` |
| indicator-position | Posición del indicador | `"bottom" \| "overlay"` | `'bottom'` |
| height | Altura en px | `number` | `200` |
| show-arrow | Flechas izquierda/derecha del escritorio web (no se renderiza en esta plataforma, se conserva solo como puesto del contrato) | `boolean` | `false` |
| disabled | Deshabilitado (se atenúa y se detiene el carrusel automático) | `boolean` | `false` |
| aria-label | Nombre de accesibilidad (si no se pasa, se anuncia el número de página) | `string` | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio de página (autoplay / gesto / current programático, todo unificado) | `{ value }` |
| input | Reescritura del índice de página controlado (cuando se pasa model-value se dispara junto con change) | `{ value }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default (predeterminado) | Contenido de las páginas del carrusel: se escribe directamente el `swiper-item` nativo, un elemento por página |

## Accesibilidad

- El elemento raíz lleva `aria-role="region"` + `aria-roledescription="carousel"`;
  el nombre accesible toma `aria-label` o el texto de anuncio del número de
  página; cada punto de los puntos indicadores lleva `aria-label="n / total"`
