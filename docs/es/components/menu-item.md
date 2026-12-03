# MenuItem (elemento de menú)

Elemento de menú de navegación independiente (modificadores active /
disabled), que se usa junto con el contenedor data-driven lh-menu o se
ensambla libremente.

> Adaptación a la plataforma: en wxapp el estado activo lo difunde el
> contenedor mediante relations del padre y la pulsación sube por relations
> con { index, indexPath }; el contenedor del extremo de Alipay es un único
> componente data-driven de items (sin superficie de registro de relations),
> por lo que este componente pasa a ser un **componente declarativo
> independiente**: active lo entrega directamente el usuario
> (index === active del contenedor) y la pulsación emite directamente
> click { index }; la cadena de indexPath de los ancestros no se puede
> recoger en el extremo y no se entrega.

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-menu-item lh-menu-item--active">Inicio</div>
    <div class="lh-menu-item">Pedidos</div>
    <div class="lh-menu-item lh-menu-item--disabled">Usuario (deshabilitado)</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-menu-item index="home" active="{{active === 'home'}}" onClick="onItemSelect">Inicio</lh-menu-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Identificador único (parámetro de retorno de click; con la cadena vacía no es pulsable) | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| active | Estado activo (lo entrega el usuario cuando index === active del contenedor) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación | `{ index }` |
