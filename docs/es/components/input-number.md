# InputNumber (contador)

Solo permite introducir valores numéricos estándar; admite botones de paso,
clamp de límites y convergencia de precisión.

> value controlado: en la retrollamada onInput del `<input>` integrado se
> hace setData del eco y se dispara el evento `input`; el usuario debe
> reescribir value para un control total (igual que lh-input).
> En el dispositivo no hay teclas de flecha del teclado ni aceleración por
> pulsación larga del ratón: el paso solo se dispara desde los botones +/−
> (`controls`); al perder el foco, los valores fuera de rango se devuelven
> con clamp a [min, max]. El teclado de entrada es `type="digit"` (con punto
> decimal).

<div class="sim-frame">
  <div class="lh-input-number">
    <div class="lh-input-number__decrease"><span class="lh-iconfont lh-iconfont--minus"></span></div>
    <input class="lh-input-number__input" value="1" />
    <div class="lh-input-number__increase"><span class="lh-iconfont lh-iconfont--plus"></span></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input-number value="{{value}}" onInput="onInput"></lh-input-number>
```

```ts
Page({
  data: { value: 1 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Límites / paso / precisión

```xml
<lh-input-number
  value="{{value}}"
  min="{{1}}"
  max="{{10}}"
  step="{{2}}"
  precision="{{2}}"
  onInput="onInput"
></lh-input-number>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor actual (null significa vacío; controlado) | number / null | `null` |
| min | Valor mínimo | number | `-Infinity` |
| max | Valor máximo | number | `Infinity` |
| step | Paso | number | `1` |
| precision | Precisión numérica (cifras decimales) | number | — |
| size | Tamaño (small / medium / large) | string | Configuración global o `medium` |
| disabled | Deshabilitado | boolean | `false` |
| controls | Mostrar los botones de control +/− | boolean | `true` |
| placeholder | Texto del marcador de posición | string | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Variación del valor (ruta de v-model) | `{ value }` |
| onChange | Variación del valor (convergencia al perder el foco / paso) | `{ value }` |
| onIncrease / onDecrease | Pulsación de los botones de paso | `{ value }` |
| onFocus / onBlur | Foco / pérdida de foco (al perder el foco se aplica clamp al valor dentro de [min, max]) | `{ value }` (blur) |
