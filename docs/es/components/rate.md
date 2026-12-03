# Valoración

Componente de valoración. El glifo estrella es un nodo de fuente iconfont; los
tres estados full / half / empty se expresan con las clases de color BEM de
share.

> value es controlado: al pulsar una estrella se disparan los eventos `input` /
> `change`, y la capa exterior los reescribe. Detección de media estrella: con
> allowHalf, la posición de la pulsación respecto al punto medio del elemento
> estrella (medición del rect del nodo `.lh-rate__star` con
> createSelectorQuery) decide estrella entera o media; si la medición falla, se
> retrocede a estrella entera. Los textos por estrella texts[] no son
> compatibles en el extremo; el texto de la puntuación pasa por el paquete de
> idiomas «{n} estrellas» y puede sobrescribirse con score-template.

<div class="sim-frame">
  <div class="lh-rate">
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--full lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-rate__star--half lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__star lh-iconfont lh-iconfont--star"></span>
    <span class="lh-rate__score">3.5 estrellas</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-rate value="{{value}}" onInput="onInput"></lh-rate>
```

```ts
Page({
  data: { value: 3 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Media estrella + texto de la puntuación

```xml
<lh-rate value="{{value}}" allow-half show-text onInput="onInput"></lh-rate>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Puntuación actual (controlada) | number | `0` |
| max | Límite de estrellas | number | `5` |
| allow-half | Si se admite la media estrella | boolean | `false` |
| readonly | Si es de solo lectura | boolean | `false` |
| disabled | Si se deshabilita | boolean | `false` |
| show-text | Si se muestra el texto de la puntuación | boolean | `false` |
| score-template | Plantilla del texto de la puntuación (forma '{n} estrellas') | string | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Cambio de la puntuación (ruta v-model) | `{ value }` |
| onChange | Cambio de la puntuación | `{ value }` |
