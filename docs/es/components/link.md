# Enlace

Enlace de texto con color semántico y forma de subrayado (tanto Ant Design
Mini como TDesign lo proporcionan).

> Adaptación a la plataforma: no existe la semántica de navegación de la
> etiqueta a; la pulsación se entrega uniformemente al evento click para que
> la gestione la capa de negocio; la forma de subrayado al pasar el cursor
> (hover) no surte efecto en el dispositivo (no hay semántica de suspensión);
> las formas always / none se aplican al nodo text mediante style en línea
> desde la capa logic.

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-link">Enlace por defecto</div>
    <div class="lh-link lh-link--primary">Enlace principal</div>
    <div class="lh-link lh-link--success">Enlace de éxito</div>
    <div class="lh-link lh-link--warning">Enlace de advertencia</div>
    <div class="lh-link lh-link--danger">Enlace de peligro</div>
    <div class="lh-link lh-link--info">Enlace de información</div>
  </div>
  <div class="demo-row">
    <div class="lh-link lh-link--primary lh-link--underline-always">Subrayado permanente</div>
    <div class="lh-link lh-link--primary lh-link--underline-none">Sin subrayado</div>
    <div class="lh-link lh-link--primary lh-link--disabled">Enlace deshabilitado</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-link type="primary" underline="always" onClick="onLinkClick">Ver detalles</lh-link>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo semántico (default / primary / success / warning / danger / info) | string | `default` |
| underline | Forma del subrayado (always / hover / none; hover se renderiza en el dispositivo como ninguno) | string | `hover` |
| disabled | Deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación (no se dispara si está deshabilitado) | `{}` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto del enlace |
| prefix / suffix | Zonas de iconos de prefijo / sufijo |
