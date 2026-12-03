# Ancla

Enlaces de navegación dentro de un contenedor de desplazamiento: resaltan la
sección actual y permiten saltar al pulsarlos (componente similar a Indexes /
Anchors de TDesign).

> Adaptación a la plataforma (registrada en el comentario de cabecera; la
> verificación real está pendiente): los desplazamientos se calculan con
> `my.createSelectorQuery()` (ámbito de página) midiendo en lote los rect de
> los anclas por `#id` y el rect del contenedor, y luego se pasan a la
> función pura `computeAnchorOffsets`; si la medición falla se anota Infinity
> (la comparación de aciertos siempre es falsa). `currentTop` toma el prop
> `scroll-top` (lo reescribe onPageScroll de la página). El salto al pulsar, a
> nivel de página, va por `my.pageScrollTo({ selector: '#<id>', duration })`;
> dentro de un scroll-view no se puede escribir el scroll-top ancestro, de
> modo que solo se emite el evento `select` (con el scrollTop objetivo) para
> que quien lo usa lo enlace de vuelta.

<div class="sim-frame">
  <div style="display: flex; gap: 16px;">
    <div class="lh-anchor" style="width: 90px;">
      <div class="lh-anchor__list">
        <div class="lh-anchor__item"><span class="lh-anchor__link lh-anchor__link--active" style="font-size: 12px;">Sección uno</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Sección dos</span></div>
        <div class="lh-anchor__item"><span class="lh-anchor__link" style="font-size: 12px;">Sección tres</span></div>
      </div>
    </div>
    <div style="flex: 1; font-size: 12px; color: #999;">← El resaltado actual se calcula con scroll-top y los desplazamientos de los anclas</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<view class="layout">
  <lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" onSelect="onSelect"></lh-anchor>
  <view id="section-1">…</view>
  <view id="section-2">…</view>
</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Sección uno' }] },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onSelect(e) { my.pageScrollTo({ scrollTop: e.detail.scrollTop, duration: 300 }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Elementos de ancla (id / title / children?; children indica jerarquía: se aplana al renderizar + sangría según el nivel) | array | `[]` |
| direction | Dirección (vertical / horizontal) | string | `vertical` |
| scroll-top | Reescritura de la posición de desplazamiento (onPageScroll de la página) | number | `0` |
| active-id | Ancla resaltada actualmente (controlada; si no se transmite, se calcula por desplazamiento) | string | `''` |
| container | Selector del contenedor (modo scroll-view) | string | `''` |
| duration | Duración del salto (ms) | number | `300` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onSelect | Pulsación del ancla | `{ id, index, scrollTop }` (scrollTop es la posición objetivo; en modo scroll-view lo enlaza de vuelta quien lo usa) |
