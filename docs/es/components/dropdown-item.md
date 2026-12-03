# DropdownItem (elemento de menú desplegable)

Elemento de menú desplegable independiente (command / disabled / divided), que
se combina con el contenedor basado en datos lh-dropdown o se ensambla
libremente.

> Adaptación del extremo: en wxapp la pulsación sube el command al contenedor
> mediante parent relations (con hideOnClick el contenedor se cierra
> automáticamente); en el extremo de Alipay el contenedor es un único componente
> basado en datos items (sin superficie de registro de relations), y este
> componente es un componente declarativo independiente: la pulsación solo emite
> click { command }, y quien lo usa coordina el contenedor por su cuenta.

<div class="sim-frame">
  <div class="lh-dropdown__item">Editar</div>
  <div class="lh-dropdown__item lh-dropdown__item--divided">Eliminar</div>
  <div class="lh-dropdown__item lh-dropdown__item--disabled">Compartir (deshabilitado)</div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-dropdown-item command="edit" onClick="onItemSelect">Editar</lh-dropdown-item>
<lh-dropdown-item command="delete" divided onClick="onItemSelect">Eliminar</lh-dropdown-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| command | Valor del comando (se sube mediante el evento click al pulsar) | string / number | — |
| disabled | Deshabilitado | boolean | `false` |
| divided | Muestra la línea divisoria | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación (no se dispara al estar deshabilitado) | `{ command }` |
