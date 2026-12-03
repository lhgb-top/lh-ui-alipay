# Búsqueda

Campo de búsqueda: envoltura con semántica de búsqueda sobre input (forma +
tecla de búsqueda + cancelación). El disparo con antirrebote (múltiples entradas
dentro de la ventana se combinan en una sola reescritura de `modelValue`), los
nombres de clase y la visibilidad del borrado consumen íntegramente la lógica
pura de `@lh-ui/share/lib/core/search/logic`; la entrada es un input nativo
(`confirm-type="search"`; `onConfirm` se corresponde con el evento `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Escribe una palabra clave</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de las DevTools de Alipay para el resultado real</p>

> **Diferencia de plataforma (registrada)**: la tecla de búsqueda la soporta el
> input nativo con `confirm-type="search"` + `onConfirm` (en los tres extremos
> web es la tecla Enter); el botón de borrado tampoco se muestra en los estados
> de solo lectura / deshabilitado (derivación de funciones puras, coincidente).
> El enlace de eventos personalizados sigue la convención camelCase de Alipay
> (`bindInput` / `bindSearch`, etc.).

## Uso básico

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Escribe una palabra clave"
  aria-label="Buscar productos"
  bindInput="onInput"
  bindSearch="onSearch"
  bindClear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Forma cuadrada y botón de cancelación

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Cancelar" bindCancel="onCancel" />
```

El botón de cancelación solo se renderiza si `cancel-text` recibe una cadena no
vacía (al pulsarlo se dispara el evento `cancel`).

## Deshabilitado y solo lectura

```xml
<lh-search model-value="Término fijo" disabled="{{true}}" />
<lh-search model-value="Término de solo lectura" readonly="{{true}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Palabra de búsqueda (controlada) | `string` | `''` |
| placeholder | Texto del marcador de posición | `string` | `''` |
| shape | Forma | `"round" \| "square"` | `'round'` |
| clearable | Muestra el botón de borrado cuando hay valor | `boolean` | `true` |
| disabled | Deshabilitado | `boolean` | `false` |
| readonly | Solo lectura (enfocable, pero no se puede escribir) | `boolean` | `false` |
| max-length | Longitud máxima de entrada (0 = sin truncamiento) | `number` | `0` |
| cancel-text | Texto del botón de cancelación (no transmitido / cadena vacía = no se renderiza) | `string` | `''` |
| aria-label | Nombre accesible (si no se transmite, toma como respaldo placeholder / el valor) | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| input | Cambio de la palabra de búsqueda (reescritura tras la combinación del antirrebote; ruta v-model) | `{ value }` |
| search | Envío de la búsqueda (input nativo confirm-type=search) | `{ value }` |
| cancel | Pulsación del botón de cancelación | — |
| clear | Pulsación del botón de borrado (tras borrar, se reescribe la cadena vacía) | — |
| focus | Foco | — |
| blur | Pérdida de foco (antes de perderlo se vacía el valor pendiente del antirrebote) | — |

## Accesibilidad

El nodo raíz lleva `aria-role="searchbox"`; si no se transmite `aria-label`, se
toma como respaldo `aria-label > placeholder > valor`; el botón de borrado lleva
su propio `aria-label="Borrar"`.
