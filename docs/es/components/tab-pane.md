# TabPane (panel de pestaña)

Panel de pestaña con renderizado persistente (visibilidad con hidden, conserva el
estado interno), se usa con el contenedor data-driven lh-tabs o de forma independiente.

> Adaptación del dispositivo: en wxapp name / label / disabled se registran en el
> contenedor mediante parent relations y el estado activo lo entrega el contenedor; en
> el lado Alipay el contenedor es un componente único data-driven por items (sin
> superficie de relations), por lo que este componente es un **componente declarativo
> independiente**: active lo entrega directamente el usuario (según el activeName del
> contenedor).

<div class="sim-frame">
  <div class="lh-tab-pane">Contenido del panel A (visible cuando está active)</div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tab-pane name="a" label="Panel A" active="{{activeName === 'a'}}">Contenido del panel A</lh-tab-pane>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| name | Nombre de la pestaña (identificador único, coincide con el modelValue del contenedor) | string | `''` |
| label | Texto de la cabecera de la pestaña | string | `''` |
| disabled | Deshabilitado (el elemento de cabecera no se puede pulsar; lo asume el contenedor) | boolean | `false` |
| active | Estado activo (visibilidad del panel) | boolean | `false` |
