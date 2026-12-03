# Autocompletar

Campo de entrada con autocompletar que filtra las opciones al escribir
(disponible tanto en Ant Design Mini como en TDesign).

> Adaptación a la plataforma: se recomienda que el panel se posicione dentro
> del árbol de componentes con un style fixed en línea (sin root-portal,
> igual que los precedentes de capas flotantes de este repositorio) + una
> máscara transparente en la página; el posicionamiento se basa en una
> medición SelectorQuery + la matemática pura del popper de share (criterio
> de capas flotantes de AGENTS 五.8); si la medición falla, el panel
> permanece oculto como marcador de posición; al seleccionar se rellena el
> label y change envía el value (contrato de share). La navegación con teclado
> (resaltado arriba / abajo, Esc, Intro) no está integrada: el input del MP
> no tiene eventos de teclas. El evento update:model-value, al igual que en
> wxapp, se transporta como change en este lado (los nombres con guion +
> dos puntos no se pueden vincular en AXML).

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" placeholder="Prueba a escribir 北 / 上" readonly />
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Escribe para filtrar"
  onChange="onChange"
  onSelect="onSelect"
  onVisibleChange="onVisibleChange"
></lh-autocomplete>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor actual (mientras se escribe es la consulta; tras la selección, el value de la opción) | string | `''` |
| options | Opciones (label para mostrar y rellenar en el campo, value para enviar; admite disabled) | array | `[]` |
| case-sensitive | El filtrado distingue mayúsculas de minúsculas | boolean | `false` |
| trim | Recorta la consulta antes de filtrar | boolean | `true` |
| placeholder | Marcador de posición | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| open-on-focus | Expande el panel de sugerencias al enfocar | boolean | `true` |
| placement | Posición de la ventana emergente | string | `bottom` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Reescritura al escribir / al seleccionar | `{ value }` |
| onSelect | Selección de una opción | `{ value, option }` |
| onVisibleChange | Visibilidad del panel | `{ visible }` |
| onFocus | Foco del campo de entrada | `{}` |
