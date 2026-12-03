# Casilla de verificación

Forma de vista dibujada a mano (el componente es visualmente idéntico al de
las demás plataformas); la marca de verificación usa iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Marcada</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Sin marcar</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Deshabilitada</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico (elemento único controlado)

```xml
<lh-checkbox label="Acepto el acuerdo de usuario" checked="{{checked}}" onChange="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Lista de selección múltiple (el conjunto se gestiona manualmente)

```xml
<lh-checkbox
  a:for="{{options}}"
  a:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  onChange="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> En P1 se proporcionará el componente `lh-checkbox-group` para albergar la
> semántica de conjunto (en línea con los componentes de formulario de las
> demás plataformas).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | El valor del elemento (se recopila en modo conjunto) | any | — |
| label | Texto de la etiqueta | string | — |
| disabled | Deshabilitada | boolean | `false` |
| checked | Estado controlado de la marca | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido personalizado más allá de la etiqueta |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Alternación | `{ checked, value }` |
