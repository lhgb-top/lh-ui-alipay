# Selector segmentado

Grupo de conmutación de al menos dos segmentos de opciones, de uso habitual para
el cambio de vistas dentro de la página. Las opciones admiten la forma abreviada
de cadena o la forma de objeto `{ label, value, disabled }`.

> La navegación con las teclas de dirección no se implementa: en el extremo no
> hay eventos de teclado. El deslizador de selección es una transición CSS pura
> (el modificador `--checked` de share); la plantilla no añade ningún elemento
> deslizador.

<div class="sim-frame">
  <div class="lh-segmented">
    <div class="lh-segmented__option lh-segmented__option--checked">Día</div>
    <div class="lh-segmented__option">Semana</div>
    <div class="lh-segmented__option">Mes</div>
    <div class="lh-segmented__option">Año</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-segmented model-value="{{value}}" options="{{options}}" onInput="onInput"></lh-segmented>
```

```ts
Page({
  data: {
    value: 'day',
    options: [
      { label: 'Día', value: 'day' },
      { label: 'Semana', value: 'week' },
      { label: 'Mes', value: 'month', disabled: true },
      { label: 'Año', value: 'year' },
    ],
  },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor actual (v-model controlado) | string / number | — |
| options | Opciones (cadena o { label, value, disabled }) | array | `[]` |
| disabled | Deshabilita todo el grupo | boolean | `false` |
| block | Ocupa todo el contenedor (las opciones se reparten el ancho) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Cambio de la selección (ruta v-model) | `{ value }` |
| onChange | Cambio de la selección | `{ value }` |
