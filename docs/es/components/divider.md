# Divisor

Línea divisoria que separa contenidos; admite las formas horizontal / vertical y
con texto.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Capítulo uno</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Capítulo dos</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## Con texto

> Diferencia entre extremos: en los extremos vue3 / uniapp el texto se aloja en
> el slot por defecto; el miniprograma no puede detectar si el slot tiene
> contenido, por lo que la forma equivalente en este extremo es el prop `text`,
> y el contenido del slot se concatena después del texto.

```xml
<lh-divider text="Capítulo uno"></lh-divider>
<lh-divider text="A la izquierda" label-position="left"></lh-divider>
<lh-divider text="Punteado" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| direction | Dirección (horizontal / vertical) | string | `horizontal` |
| dashed | Discontinua | boolean | `false` |
| text | Texto (forma equivalente de este extremo; consulta la nota de diferencia anterior) | string | — |
| label-position | Alineación del texto (left / center / right) | string | `center` |
| border-style | Estilo del borde (dashed / dotted), tiene prioridad sobre dashed | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido añadido después del texto `text` (consulta la nota de diferencia de este extremo anterior) |
