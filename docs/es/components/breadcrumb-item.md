# BreadcrumbItem (elemento de navegación)

Elemento de navegación de ruta independiente (enlace / texto + separador +
puntos suspensivos de plegado), que se usa junto con el contenedor de datos
lh-breadcrumb o se ensambla de forma independiente.

> Adaptación a la plataforma: los parámetros de posición de wxapp (index /
> isLast / isHidden / ellipsisBefore / separator) los entrega el contenedor
> mediante parent relations; el contenedor del lado de Alipay es un componente
> único dirigido por datos items (sin superficie de registro de relations), de
> modo que este componente utiliza **props declarativas independientes**. El
> salto del enlace se entrega mediante click a quien lo usa; cuando `to` no
> está vacío, el componente además invoca my.navigateTo; la pulsación de los
> puntos suspensivos emite expand para que quien lo usa reescriba el estado
> desplegado del contenedor.

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Inicio</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><div class="lh-breadcrumb__text">Centro de pedidos</div></div>
        <div class="lh-breadcrumb__separator">/</div>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Detalles de envío</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-breadcrumb-item label="Centro de pedidos" to="/pages/order/order" index="{{1}}" onCLick="onItemClick"></lh-breadcrumb-item>
<lh-breadcrumb-item label="Página actual" index="{{2}}" is-last="{{true}}"></lh-breadcrumb-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| label | Texto del elemento (texto de respaldo del slot por defecto) | string | `''` |
| to | Dirección del salto (se renderiza como enlace cuando no está vacío y no es el último elemento) | string | `''` |
| separator | Separador | string | `/` |
| index | Número de orden del elemento (se usa en los parámetros de callback de click) | number | `-1` |
| is-last | Último elemento (página actual, se renderiza como texto) | boolean | `true` |
| is-hidden | Oculto al plegar (a:if omite el renderizado) | boolean | `false` |
| ellipsis-before | Los puntos suspensivos de plegado se renderizan antes de este elemento | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onClick | Pulsación del enlace | `{ to, index }` |
| onExpand | Pulsación del botón de puntos suspensivos | `{}` |
