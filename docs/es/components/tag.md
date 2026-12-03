# Etiqueta

Etiqueta para marcar y seleccionar.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Etiqueta</span>
    <span class="lh-tag lh-tag--success">Éxito</span>
    <span class="lh-tag lh-tag--warning">Advertencia</span>
    <span class="lh-tag lh-tag--danger">Peligro</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Redondeada</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">Borde</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tag type="primary">Etiqueta</lh-tag>
<lh-tag type="success">Éxito</lh-tag>
<lh-tag type="warning">Advertencia</lh-tag>
<lh-tag type="danger">Peligro</lh-tag>
```

## Cerrable

```xml
<lh-tag closable type="primary" onClose="onClose">Cerrable</lh-tag>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo (default / primary / success / warning / danger / info) | string | `default` |
| size | Tamaño | string | Configuración global o `medium` |
| closable | Cerrable | boolean | `false` |
| disabled | Deshabilitado (no emite close) | boolean | `false` |
| round | Redondeada | boolean | `false` |
| hit | Forma de borde | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto de la etiqueta |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClose | Pulsación del botón de cierre | — |
