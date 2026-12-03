# Tooltip (información sobre herramientas)

Globo de texto ligero; el contenido va por la prop `content`. La visualización
es totalmente controlada.

> Adaptación de plataforma: el posicionamiento es una clase preset de placement
> (CSS puro); la activación por hover y los showDelay / hideDelay son semántica
> de ratón y se ignoran en la plataforma.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--default">Púlsame para mostrar la pista</button>
    <div class="lh-tooltip__popper lh-tooltip__popper--top" style="position: absolute; top: calc(100% + 8px); left: 0;">
      <div class="lh-tooltip__content" style="font-size: 13px;">Esto es una pista de texto</div>
      <div class="lh-tooltip__arrow"></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tooltip visible="{{visible}}" content="Esto es una pista de texto" onVisibleChange="onVisibleChange">
  <lh-button onClick="onTrigger">Púlsame para mostrar la pista</lh-button>
</lh-tooltip>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| content | Contenido de texto | string | — |
| placement | Posición (top / bottom / left / right y -start/-end) | string | `top` |
| trigger | Forma de activación (en la plataforma solo es válido click) | string | `click` |
| effect | Tema (dark / light) | string | `dark` |
| max-width | Anchura máxima | number / string | — |
| show-delay | Retardo de visualización en ms (en la plataforma se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| hide-delay | Retardo de ocultación en ms (en la plataforma se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| disabled | Deshabilitado | boolean | `false` |
| z-index | Jerarquía (si no se establece, toma la configuración global) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador (el contenido va por la prop content) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onClose | Cierre | — |
