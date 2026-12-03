# Campo de entrada

Campo de entrada con etiqueta flotante (la interacción es consistente con la
etiqueta flotante de Material 3; el comportamiento está alineado entre todos
los extremos).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Nombre de usuario</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Introduce el nombre de usuario">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Nota</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Estado deshabilitado" disabled>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input label="Nombre de usuario" placeholder="Introduce el nombre de usuario" value="{{value}}" onInput="onInput"></lh-input>
```

Uso controlado: dentro de la retrollamada `onInput` se reescribe value (la
semántica es la misma que la de v-model en vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Posición de label

```xml
<lh-input label="Correo" label-position="top"></lh-input>
<lh-input label="Código de verificación" label-position="left"></lh-input>
```

Admite `float` (por defecto, flotante) / `top` / `left` / `right` / `bottom`.

## Conteo de caracteres

```xml
<lh-input label="Nota" maxlength="{{20}}" show-word-limit></lh-input>
```

## Vaciado / deshabilitado / contraseña

```xml
<lh-input label="Buscar" clearable></lh-input>
<lh-input label="Contraseña" password></lh-input>
<lh-input label="Solo lectura" value="No editable" disabled></lh-input>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor de entrada (controlado) | string | `''` |
| type | Tipo del input nativo (text/number/idcard/digit) | string | `text` |
| size | Tamaño (mini / small / medium / large / x-large) | string | Configuración global o `medium` |
| label | Texto de la etiqueta | string | — |
| label-position | Posición de la etiqueta | string | `float` |
| placeholder | Texto del marcador de posición | string | — |
| password | Modo contraseña | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Vaciado | boolean | `false` |
| show-word-limit | Mostrar el conteo de caracteres | boolean | `false` |
| maxlength | Longitud máxima (-1 = sin límite) | number | — |
| minlength | Longitud mínima (para la visualización del conteo) | number | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Entrada | `{ value }` |
| onChange | Variación del valor (igual que input) | `{ value }` |
| onFocus | Foco | — |
| onBlur | Pérdida de foco | — |
| onClear | Pulsación del botón de vaciado | — |
