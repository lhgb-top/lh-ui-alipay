# Selector de color

Selector de color formado por disparador + panel (placa de saturación /
tono / deslizador de opacidad / colores predefinidos / entrada hex-rgb)
(Ant Design Mini y TDesign también lo ofrecen).

> Adaptación de la plataforma: el panel se posiciona dentro del árbol de
> componentes con un estilo fijo en línea (sin root-portal) + medición con
> SelectorQuery + matemáticas puras del popper de share (criterio de capas
> flotantes de la sección 5.8 de AGENTS); si la medición falla, el panel se repliega; el
> arrastre usa los tres eventos touch + conversión con caché de medidas
> (idéntico a la rama MP de wxapp / uniapp); el fondo de la placa de
> saturación es un color sólido hsl del tono actual (los estilos share no
> tienen esa regla de degradado doble y la plataforma no añade el efecto por
> su cuenta; lo añadirá share de forma unificada); el ajuste fino con teclado
> no se integra (MP no tiene eventos de teclado). El evento
> update:model-value de wxapp se expresa mediante change en esta plataforma
> (el nombre con guion más dos puntos no se puede enlazar en AXML).

<div class="sim-frame">
  <div class="lh-color-picker">
    <div class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></div>
    <div class="lh-color-picker__value">#2B4C7C</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-color-picker
  model-value="{{color}}"
  predefine="{{predefine}}"
  onChange="onChange"
></lh-color-picker>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Color actual (cadena hex / rgb; cadena vacía significa sin selección) | string | `''` |
| format | Formato de salida (hex / rgb) | string | `hex` |
| show-alpha | Deslizador de opacidad | boolean | `false` |
| predefine | Paleta de colores predefinidos (array de cadenas hex / rgb) | array | `[]` |
| size | Tamaño | string | `medium` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Se puede vaciar | boolean | `false` |
| placeholder | Marcador de posición | string | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Cambio de color (en tiempo real durante el arrastre / en dos pasos desde la entrada / selección directa de la muestra) | `{ value }` |
| onClear | Vaciado | `{}` |
| onVisibleChange | Mostrar u ocultar el panel | `{ visible }` |
