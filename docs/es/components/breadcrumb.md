# Ruta de navegación (breadcrumb)

Muestra la ruta de la página actual y permite volver rápidamente a cualquier
página anterior. Los datos de los elementos pasan por el prop `items` (dirigido
por datos, en sustitución de los componentes hijo por slot).

> El salto de los enlaces está dirigido por eventos: al pulsar un elemento no
> final con `to` se emite `item-click { index, item, to }`, y quien lo usa
> ejecuta `my.navigateTo` por su cuenta (el componente no se acopla a la API
> de navegación).
> Tras pulsar los puntos suspensivos se expande todo (estado interno expanded;
> una vez desplegado, maxItems deja de surtir efecto).

<div class="sim-frame">
  <div class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Inicio</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item">
        <div class="lh-breadcrumb__link"><span class="lh-breadcrumb__text">Gestión de actividades</span></div>
        <span class="lh-breadcrumb__separator">/</span>
      </div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last">
        <div class="lh-breadcrumb__text">Detalles de la actividad</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-breadcrumb items="{{items}}" onItemClick="onItemClick"></lh-breadcrumb>
```

```ts
Page({
  data: {
    items: [
      { label: 'Inicio', to: '/pages/index/index' },
      { label: 'Gestión de actividades', to: '/pages/index/index' },
      { label: 'Detalles de la actividad' },
    ],
  },
  onItemClick(e) {
    // Solo responden los elementos no finales con to (el último elemento es la posición actual)
    if (e.detail.to) my.navigateTo({ url: e.detail.to })
  },
})
```

## Plegado

```xml
<lh-breadcrumb items="{{longItems}}" max-items="{{3}}"></lh-breadcrumb>
```

Regla de plegado: primer elemento + puntos suspensivos + los últimos
`maxItems - 1` elementos; un valor menor que 2 significa que no se pliega.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Datos de los elementos de la ruta (label / to) | array | `[]` |
| separator | Carácter separador | string | `/` |
| max-items | Número máximo de elementos visibles (menor que 2: no se pliega) | number | `0` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onItemClick | Pulsación de un elemento no final con to | `{ index, item, to }` |
