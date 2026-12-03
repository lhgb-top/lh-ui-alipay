# Lista virtual

Lista virtual de altura fija para grandes volúmenes de datos: solo se renderizan
los elementos del intervalo visible + las filas de sobreexploración. scrollTop
se toma del detail del evento onScroll del scroll-view y se entrega al núcleo
compartido computeRange de share (en la plataforma no hay escucha de scroll
DOM).

> Modo de altura fija (por defecto): `item-height` es la única fuente de la
> altura de los elementos.
> Modo de altura dinámica (se activa con `estimated-item-height > 0`): la
> primera pantalla se renderiza con la altura estimada y las alturas reales se
> miden de forma asincrónica con SelectorQuery y se rellenan (share
> buildVirtualItems / patchMeasuredSize / findVirtualRange).
> items es un array basado en datos (el campo label renderiza el texto): la
> plataforma no tiene slots con alcance de vue ni funciones de renderizado
> #default; el contenido personalizado de los elementos se puede abordar
> escuchando `item-tap` o sobrescribiendo los estilos con la clase
> lh-virtual-list (con addGlobalClass activado).
> Solución de posicionamiento: dentro del contenedor scroll-view de altura fija
> se coloca un marcador de posición phantom (sostiene la altura total para crear
> la barra de desplazamiento), la ventana se desplaza con translateY y los
> elementos se posicionan de forma absoluta (top = desplazamiento relativo).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 160px; overflow: auto; position: relative;">
    <div class="lh-virtual-list__phantom" style="height: 400px; position: relative;">
      <div class="lh-virtual-list__window" style="position: absolute; top: 0; left: 0; right: 0;">
        <div class="lh-virtual-list__item" style="height: 40px;">Elemento de lista 1</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Elemento de lista 2</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Elemento de lista 3</div>
        <div class="lh-virtual-list__item" style="height: 40px;">Elemento de lista 4</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-virtual-list
  items="{{items}}"
  item-height="{{40}}"
  height="{{300}}"
  onItemTap="onItemTap"
></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: `item-${i}`,
      label: `Elemento de lista ${i + 1}`,
    })),
  },
  onItemTap(e) { console.log(e.detail.index, e.detail.item) },
})
```

## Altura dinámica

```xml
<lh-virtual-list
  items="{{items}}"
  estimated-item-height="{{60}}"
  height="{{300}}"
></lh-virtual-list>
```

Si las alturas de los elementos no son uniformes, pasa `estimated-item-height`
(>0) para entrar en el modo de altura dinámica: la primera pantalla se renderiza
con la altura estimada y, a continuación, SelectorQuery mide las alturas reales
y las rellena; `item-height` sirve como respaldo, en el mismo modo, para los
elementos aún no medidos.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Elementos de datos (label renderiza el texto; si falta key, retrocede al índice) | array | `[]` |
| item-height | Altura de cada elemento en px (única fuente de altura en el modo de altura fija; respaldo en el modo dinámico) | number | `40` |
| estimated-item-height | Altura estimada del elemento en px (>0 activa el modo de altura dinámica; tras renderizar la primera pantalla con la estimación, se mide y se rellena) | number | `0` |
| height | Altura de la ventana gráfica (número en px o cadena 'NNpx') | string / number | `300` |
| overscan | Filas de sobreexploración | number | `2` |
| key-field | Nombre del campo key | string | `key` |
| label-field | Nombre del campo label | string | `label` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onScroll | Desplazamiento | `{ scrollTop, start, end, offsetY, totalHeight }` |
| onItemTap | Pulsación de un elemento de la lista | `{ index, item }` |
