# Lista

Carga automática al llegar al final (flujo de paginación): portada en
scroll-view (`scroll-y` + `lower-threshold` + `onScrollToLower`); la máquina
de estados y el umbral de llegada al final consumen
`@lh-ui/share/lib/core/list/logic`; el indicador de carga incrusta
`lh-spinner`, y los textos de finished / error provienen del paquete de
idioma de share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Paisaje, primera fila</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Flores y aves, segunda fila</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">Figuras, tercera fila</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">No hay más elementos</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de las DevTools de Alipay para el resultado real</p>

> **Diferencia de plataforma (registrada)**: el portador del desplazamiento es
> el scroll-view renderizado por el propio componente (el prop `height` fija
> la altura del contenedor); los escenarios de desplazamiento a nivel de
> página los impulsa la propia página del usuario (el componente trabaja de
> forma controlada). `empty-text` y el slot empty no surten efecto en este
> extremo porque no se puede obtener el conteo de contenidos (el entorno de
> ejecución del miniprograma no permite acceder a la lista de nodos hijo del
> slot predeterminado); si necesitas un estado vacío, usa `finished` y un
> `lh-empty` renderizado por ti mismo.

## Uso básico

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  onLoad="onLoadMore"
>
  <view a:for="{{items}}" a:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['Paisaje, primera fila', 'Flores y aves, segunda fila'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // Datos obtenidos: se añaden las entradas y se pone loading=false;
      // cuando se han obtenido todos, finished=true; en caso de error, error=true
      this.setData({ items: this.data.items.concat(['Figuras, tercera fila']), loading: false })
    }, 800)
  },
})
```

## Reintento en caso de error

El estado `error` renderiza en el pie «Error de carga, pulsa para reintentar»;
al pulsar, el componente reescribe `update:error` y vuelve a disparar `load`
(el usuario solicita los datos).

```xml
<lh-list height="{{200}}" error="{{error}}" onLoad="onLoadMore">
  <view a:for="{{items}}" a:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| loading | Cargando (el pie renderiza el slot loading; mientras tanto no se vuelve a disparar la llegada al final) | `boolean` | `false` |
| finished | Todo cargado (el pie renderiza «No hay más elementos» y se detiene la escucha de llegada al final) | `boolean` | `false` |
| error | Error de carga (el pie renderiza la entrada de reintento; al pulsar se vuelve a disparar load) | `boolean` | `false` |
| offset | Anticipación en px de la llegada al final (se mapea al lower-threshold del scroll-view) | `number` | `100` |
| immediate-check | Comprobación inmediata tras el montaje (si la primera pantalla ya está al final, se dispara load directamente) | `boolean` | `true` |
| height | Altura en px del contenedor de desplazamiento (0 = no se fija; queda a criterio del contenedor del usuario) | `number` | `0` |
| empty-text | Texto del estado vacío (no surte efecto en este extremo; solo se conserva como marcador de posición del contrato) | `string` | — |
| aria-label | Nombre de accesibilidad | `string` | — |

## Events

| Evento | Descripción | detail |
| --- | --- | --- |
| load | Llegada al final (o acierto de la comprobación inmediata al montar): el usuario solicita los datos y luego actualiza loading/finished/error | — |
| update:error | Reescritura al pulsar reintentar en estado error (`{ value: false }`) | `{ value }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default (predeterminado) | Contenido de las entradas de la lista |
| loading | Aviso de carga (por defecto `lh-spinner`) |
| finished | Aviso de final (por defecto «No hay más elementos» desde el paquete de idioma) |
| error | Aviso de error (por defecto «Error de carga, pulsa para reintentar»; al pulsar se vuelve a disparar load) |

## Accesibilidad

El nodo raíz lleva `aria-role="feed"`; si no se pasa `aria-label`,
`getListAria` de share core genera el anuncio de respaldo según el estado
(cargando / final / reintento de error).
