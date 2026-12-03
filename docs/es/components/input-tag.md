# Entrada de etiquetas

Entrada de etiquetas con una fila de etiquetas + un campo de entrada en línea
(tanto TDesign como Vant la proporcionan).

> Adaptación a la plataforma: la tecla enter va por la tecla de finalización
> del teclado virtual (onConfirm); comma / space se deciden por el carácter
> final del valor introducido (el miniprograma no tiene eventos de tecla); la
> navegación por teclado y el borrado de la última etiqueta con backspace no
> están integrados. El evento update:model-value se expresa en este extremo
> con change, al igual que en wxapp (los nombres con guion y dos puntos no se
> pueden enlazar en AXML).

<div class="sim-frame">
  <div class="lh-input-tag">
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Estilo chino</div><div class="lh-input-tag__tag-close">✕</div></div>
    <div class="lh-input-tag__tag"><div class="lh-input-tag__tag-text">Tinta china</div><div class="lh-input-tag__tag-close">✕</div></div>
    <input class="lh-input-tag__input" placeholder="Introduce y pulsa la tecla de finalización" readonly />
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Introduce y pulsa la tecla de finalización"
  onChange="onChange"
  onAdd="onAdd"
  onRemove="onRemove"
></lh-input-tag>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Etiquetas actuales (controlado: cuando no está vacío se sincroniza de vuelta con el espejo) | string[] | `[]` |
| trigger | Tecla que dispara el envío (enter / comma / space) | string | `enter` |
| placeholder | Marcador de posición | string | `''` |
| max | Límite máximo de etiquetas (los números no positivos desactivan el límite) | number | `0` |
| allow-duplicate | Permitir etiquetas duplicadas | boolean | `false` |
| readonly | Solo lectura (no se renderizan el campo de entrada ni el botón de cierre) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Variación de las etiquetas | `{ value }` |
| onAdd | Etiqueta añadida | `{ tag }` |
| onRemove | Etiqueta eliminada | `{ tag }` |
