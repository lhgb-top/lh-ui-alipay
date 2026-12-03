# Actualizar al deslizar

Actualización al deslizar hacia abajo: máquina de estados de gesto pulling →
loosing → loading → success; la máquina de estados y la derivación de los textos
consumen íntegramente la lógica pura de
`@lh-ui/share/lib/core/pull-refresh/logic`.

> **Diferencia de plataforma (registrada)**: el scroll-view de este extremo **no
> tiene capacidad refresher**; el componente se degrada a «contenedor de
> actualización controlada»: quien lo usa establece `model-value=true` en el
> `onPullDownRefresh` a nivel de página y el componente renderiza la vista de la
> cabecera de carga; tras obtener los datos se establece `false` y, tras una
> breve indicación de success (500 ms), se restaura. uniapp/wxapp usan la
> correspondencia de eventos refresher del scroll-view (consulta la
> documentación de cada extremo); los tres extremos web usan gestos touch.

## Uso básico (controlado a nivel de página)

```xml
<lh-pull-refresh model-value="{{refreshing}}" head-height="{{50}}">
  <view a:for="{{items}}" a:key="*this" class="item">Elemento {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  /** Actualización al deslizar a nivel de página: al dispararse establece refreshing=true */
  onPullDownRefresh() {
    this.setData({ refreshing: true })
    setTimeout(() => {
      const times = this.data.times + 1
      this.setData({
        times,
        items: [1, 2, 3].map((i) => i + times * 3),
        refreshing: false, // tras terminar se establece false; tras la indicación de éxito se restaura automáticamente
      })
    }, 800)
  },
})
```

La página debe habilitar la actualización al deslizar en
`miniapp/mini.project.json` o en el `style` de la página (vista previa de
«Actualizar al deslizar» en las DevTools de Alipay). El `onPullDownRefresh` de
la página es la única fuente real de disparo en este extremo (uso registrado a
nivel de página).

## Cabecera personalizada

El slot con nombre `head` sustituye la indicación de texto por defecto:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Cargando…</text></view>
  <view>Contenido</view>
</lh-pull-refresh>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Actualizando (controlado: la página lo establece a true desde onPullDownRefresh / o la capa de negocio) | `boolean` | `false` |
| head-height | Altura de la cabecera / altura de adsorción en px | `number` | `50` |
| pulling-text | Indicación de arrastre hacia abajo (si no se transmite, pasa por el paquete de idiomas pullRefresh.pulling) | `string` | `''` |
| loosing-text | Indicación de liberación (si no se transmite, pasa por el paquete de idiomas pullRefresh.loosing; en este extremo solo es renderizado estático) | `string` | `''` |
| loading-text | Indicación de actualización (si no se transmite, pasa por el paquete de idiomas pullRefresh.loading) | `string` | `''` |
| success-text | Indicación de éxito (si no se transmite, pasa por el paquete de idiomas pullRefresh.success) | `string` | `''` |
| disabled | Deshabilitado (la cabecera no se renderiza) | `boolean` | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la página |
| head | Cabecera personalizada (se renderiza en los estados loading / success) |

## Accesibilidad

El `aria-busy` del nodo raíz refleja el estado de actualización.
