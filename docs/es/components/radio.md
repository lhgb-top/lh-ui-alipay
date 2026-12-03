# Botón de radio

Regla de selección (fuente única share `isRadioChecked`): `model-value` es igual
al `value` de ese elemento según `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Opción A (seleccionada)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Opción B</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-radio label="Opción A" value="a" model-value="{{current}}" onChange="onChange"></lh-radio>
<lh-radio label="Opción B" value="b" model-value="{{current}}" onChange="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | El valor de ese elemento | any | — |
| label | Texto de la etiqueta | string | — |
| disabled | Deshabilitado | boolean | `false` |
| model-value | Valor seleccionado actualmente | any | — |
| type | Tipo semántico (success / warning / error / info / danger) | string | `primary` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido personalizado más allá de la etiqueta |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Selección de un elemento | `{ value }` |
