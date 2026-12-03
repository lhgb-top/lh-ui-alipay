# Popover (cuadro emergente)

Disparador (slot por defecto) + globo flotante (título / contenido). La
visualización es totalmente controlada.

> Adaptación del extremo: la posición es una clase preestablecida placement
> (CSS puro), sin medición DOM; los disparadores hover/focus y las demoras son
> semántica de ratón y se ignoran en el extremo.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Púlsame para mostrar el globo</button>
    <div class="lh-popover__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 200px;">
      <div class="lh-popover__title">Título del globo</div>
      <div class="lh-popover__content" style="font-size: 13px;">Este es el contenido del globo</div>
      <div class="lh-popover__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-popover visible="{{visible}}" title="Título del globo" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Púlsame para mostrar el globo</lh-button>
  <view>Contenido del globo (slot por defecto)</view>
</lh-popover>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| placement | Posición (top / bottom / left / right y -start/-end) | string | `top` |
| trigger | Forma de disparo (en el extremo solo es válido click) | string | `click` |
| title | Título | string | — |
| width | Ancho | number / string | — |
| disabled | Deshabilitado | boolean | `false` |
| arrow | Muestra la flecha | boolean | `true` |
| popper-class | Clase personalizada de la capa emergente | string | — |
| show-after | Demora de visualización en ms (en el extremo se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| hide-after | Demora de ocultación en ms (en el extremo se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| z-index | Nivel (si no se establece, pasa por la configuración global) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador y contenido del globo (el contenido del slot por defecto se renderiza a la vez en ambos lugares; title tiene prioridad como título) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onClose | Cierre | — |
