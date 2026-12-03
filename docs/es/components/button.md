# Botón

Botón de uso habitual; la etiqueta nativa `<button>` conserva el envío de
formularios y las capacidades abiertas de Alipay.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">Botón principal</button>
    <button class="lh-button lh-button--success lh-button--medium">Éxito</button>
    <button class="lh-button lh-button--warning lh-button--medium">Advertencia</button>
    <button class="lh-button lh-button--danger lh-button--medium">Peligro</button>
    <button class="lh-button lh-button--default lh-button--medium">Botón por defecto</button>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button type="primary">Botón principal</lh-button>
<lh-button type="success">Éxito</lh-button>
<lh-button type="warning">Advertencia</lh-button>
<lh-button type="danger">Peligro</lh-button>
```

## Deshabilitado y en carga

```xml
<lh-button disabled>Deshabilitado</lh-button>
<lh-button loading>Cargando</lh-button>
```

## Bloque / redondeado / circular / plano

```xml
<lh-button block>Botón en bloque</lh-button>
<lh-button round>Redondeado</lh-button>
<lh-button circle>Circular</lh-button>
<lh-button plain>Plano</lh-button>
```

## Capacidades abiertas de Alipay

`open-type` se transmite al `<button>` integrado (getAuthorize / share y
otras capacidades abiertas de Alipay; no son compatibles con getUserInfo /
getPhoneNumber del lado de WeChat); la respuesta de autorización se obtiene en
`onOpentypeevent` con el detail original:

```xml
<lh-button open-type="getAuthorize" onOpentypeevent="onOpenType">Obtener autorización</lh-button>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo (default / primary / success / warning / danger / info) | string | `default` |
| size | Tamaño (mini / small / medium / large / x-large) | string | Configuración global o `medium` |
| plain | Botón plano | boolean | `false` |
| block | Disposición en bloque | boolean | `false` |
| round | Redondeado | boolean | `false` |
| circle | Circular | boolean | `false` |
| loading | En carga | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| open-type | Capacidad abierta de Alipay (se transmite al button integrado) | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto del botón |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación (no se emite al estar deshabilitado o en carga) | — |
| onOpentypeevent | Respuesta de la capacidad abierta de Alipay | detail del evento nativo |
