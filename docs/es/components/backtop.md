# Volver arriba

Botón para volver a la parte superior que aparece cuando la distancia de
desplazamiento supera un umbral (componente similar de TDesign).

> Adaptación a la plataforma (registrada en el comentario de cabecera): las
> funciones de share `resolveScrollTarget` / `getScrollTop` / `backToTop` /
> `supportsScrollEnd` (conexión directa con document.querySelector /
> window.scrollTo / matchMedia) se eliminan y no se importan (aserción
> inversa de la spec). La visibilidad la controla el prop `scroll-top` (lo
> reescribe onPageScroll de la página); el regreso a la parte superior, a
> nivel de página, va por `my.pageScrollTo({ scrollTop: 0, duration })`, y
> dentro del componente (modo scroll-view) se utiliza un scroll-view propio
> que toma el slot y lleva el scroll-top a 0 con setData. Las clases de
> transición fade (semántica de Vue transition) no se importan en esta
> plataforma; la visibilidad se gestiona con `a:if`.

<div class="sim-frame">
  <div style="position: relative; height: 80px;">
    <div class="lh-backtop" style="position: absolute; right: 24px; bottom: 16px; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 4px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,.12); font-size: 12px;">Arriba</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<view class="page" onPageScroll="onPageScroll">
  ...
  <lh-backtop scroll-top="{{scrollTop}}" onClick="onClick"></lh-backtop>
</view>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(e) { this.setData({ scrollTop: e.scrollTop }) },
  onClick() { my.pageScrollTo({ scrollTop: 0, duration: 300 }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visibility-height | Umbral de visualización (px) | number | `200` |
| duration | Duración del regreso a la parte superior (ms) | number | `300` |
| target | Selector de destino (registrado para el modo scroll-view) | string | `page` |
| scroll-top | Reescritura de la posición de desplazamiento (onPageScroll de la página) | number | `0` |
| height | Altura del disparador (se añade px al valor numérico) | number / string | — |
| right | Distancia respecto a la derecha | number | `20` |
| bottom | Distancia respecto a la parte inferior | number | `20` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación del botón (el regreso a la parte superior lo ejecuta quien lo usa, o bien el modo scroll-view del componente de forma automática) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del disparador (por defecto se renderiza el botón integrado) |
