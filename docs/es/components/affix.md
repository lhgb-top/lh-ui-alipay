# Anclaje

Fija un elemento de la página en una posición determinada (componente similar
a Sticky de TDesign / Ant Design Mini).

> Dos rutas en el dispositivo (registradas en el comentario de cabecera; la
> verificación real está pendiente): con solo `offset-top` se usa **CSS
> sticky** (`position: sticky; top: Npx`, mapa en línea, sin medición);
> cuando `offset-bottom > 0` o se especifica target se entra en **modo
> preciso**: en la fase ready se mide el rect del marcador de posición como
> referencia, la entrada de desplazamiento la reescribe quien lo usa en el
> prop `scroll-top` (onPageScroll de la página / onScroll del scroll-view) y
> se pasa a la función pura `isAffixFixed` de share. El marcador de posición
> de igual altura tras salir del flujo con fixed se hace con style en línea
> (share no tiene BEM de marcador de posición; no crear clases).
>
> Limitación: el componente no puede escuchar contenedores de desplazamiento
> ancestros; si no se vincula `scroll-top`, la ruta precisa no surte efecto.

<div class="sim-frame">
  <div style="height: 120px; overflow: auto; border: 1px solid #eee; position: relative;">
    <div style="height: 40px;"></div>
    <div class="lh-affix" style="position: sticky; top: 8px;">
      <span class="lh-tag lh-tag--primary" style="font-size: 12px;">Elemento anclado</span>
    </div>
    <div style="height: 160px;"></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-affix offset-top="{{48}}" onFixedChange="onFixedChange">
  <lh-tag type="primary">Elemento anclado</lh-tag>
</lh-affix>
```

```ts
Page({
  onFixedChange(e) { console.log(e.detail.fixed) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| offset-top | Distancia respecto al borde superior (px; con solo este prop se usa CSS sticky) | number | `0` |
| offset-bottom | Distancia respecto al borde inferior (>0 entra en modo preciso) | number | `0` |
| disabled | Deshabilita la fijación | boolean | `false` |
| scroll-top | Reescritura de la posición de desplazamiento (entrada de desplazamiento del modo preciso, la vincula quien lo usa) | number | `0` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido anclado |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onFixedChange | Cambio del estado de fijación | `{ fixed }` |
