# SubMenu (submenú)

Submenú de navegación (título + flecha + panel vertical inline), se usa con el
contenedor data-driven lh-menu o se ensambla libremente.

> Adaptación del dispositivo: en wxapp el contexto (mode / collapse / openeds) lo emite
> el contenedor mediante relations, con dos formas: vertical inline y horizontal plegada
> emergente (root-portal + popper); en el lado Alipay el contenedor es un componente
> único data-driven por items (sin superficie de relations), por lo que este componente
> solo entrega la **forma vertical inline** (props declarativas expanded / active; al
> pulsar el título emite toggle para que el usuario lo reescriba); el panel emergente en
> modo horizontal / colapsado lo asume el panel popper data-driven del contenedor
> lh-menu. El anidamiento de sub-menu no es compatible (igual que en wxapp, aplazado).

<div class="sim-frame">
  <div class="lh-menu">
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title">Gestión de productos <span class="lh-sub-menu__arrow">▾</span></div>
      <div class="lh-sub-menu__inline">
        <div class="lh-sub-menu__inline-content">
          <div class="lh-menu-item">Lista de productos</div>
          <div class="lh-menu-item">Nuevo producto</div>
        </div>
      </div>
    </div>
    <div class="lh-sub-menu lh-sub-menu--disabled">
      <div class="lh-sub-menu__title">Gestión de pedidos (deshabilitado) <span class="lh-sub-menu__arrow">▾</span></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-sub-menu index="goods" title="Gestión de productos" expanded="{{expanded}}" onToggle="onToggle">
  <lh-menu-item index="goods-list" onClick="onItemSelect">Lista de productos</lh-menu-item>
</lh-sub-menu>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Identificador único (parámetro de toggle) | string | `''` |
| title | Título | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| active | Estado activo (lo entrega el usuario cuando se activa un item subordinado) | boolean | `false` |
| expanded | Estado expandido (controlado; al pulsar el título emite toggle para que el usuario lo reescriba) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onToggle | Pulsación en el título | `{ index, opened }` |
