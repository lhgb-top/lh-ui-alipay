# Popconfirm (confirmación emergente)

Interacción de confirmación ligera que evita que el diálogo interrumpa el flujo
de operaciones. Los botones de acción reutilizan lh-button (share styles solo
gestiona la disposición `__actions`).

> Adaptación del extremo: la posición es una clase preestablecida placement
> (CSS puro); el disparador por hover y las demoras se ignoran.

<div class="sim-frame">
  <div style="position: relative; display: inline-block;">
    <button class="lh-button lh-button--danger">Eliminar</button>
    <div class="lh-popconfirm__popper" style="position: absolute; top: calc(100% + 8px); left: 0; width: 220px;">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning"></span>
        <div class="lh-popconfirm__title" style="font-size: 13px;">¿Seguro que deseas eliminar este registro?</div>
      </div>
      <div class="lh-popconfirm__actions">
        <button class="lh-button lh-button--default lh-button--small">Pensándolo mejor</button>
        <button class="lh-button lh-button--primary lh-button--small">Eliminar</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-popconfirm
  visible="{{visible}}"
  title="¿Seguro que deseas eliminar este registro?"
  confirm-text="Eliminar"
  cancel-text="Pensándolo mejor"
  onConfirm="onConfirm"
  onCancel="onCancel"
  onVisibleChange="onVisibleChange"
>
  <lh-button type="danger" onClick="onTrigger">Eliminar</lh-button>
</lh-popconfirm>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra (controlado) | boolean | `false` |
| type | Tono semántico (warning / info / danger / success) | string | `warning` |
| title | Título | string | — |
| confirm-text | Texto del botón de confirmación (si no se establece, pasa por locale) | string | locale |
| cancel-text | Texto del botón de cancelación (si no se establece, pasa por locale) | string | locale |
| confirm-button-type | Tipo del botón de confirmación (primary / default …) | string | `primary` |
| placement | Posición | string | `top` |
| trigger | Forma de disparo (en el extremo solo es válido click) | string | `click` |
| disabled | Deshabilitado | boolean | `false` |
| show-icon | Muestra el icono del tono | boolean | `true` |
| popper-class | Clase personalizada de la capa flotante | string | `''` |
| show-after | Demora de visualización en ms (en el extremo se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| hide-after | Demora de ocultación en ms (en el extremo se simplifica a efecto inmediato; el contrato se conserva) | number | — |
| z-index | Nivel (si no se establece, pasa por la configuración global) | number | Configuración global |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onConfirm | Confirmación | — |
| onCancel | Cancelación | — |
| onVisibleChange | Cambio de visibilidad | `{ visible }` |
| onClose | Cierre | `{ reason }` |
