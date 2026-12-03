# Formulario

Contenedor de formulario (lh-form) + elemento de formulario (lh-form-item) con
funciones de recopilación de datos, validación y envío. Los miniprogramas no
tienen provide/inject: el model / rules / la configuración de etiquetas de form
se distribuyen activamente a cada form-item mediante relations, y las props
homónimas del propio item tienen prioridad.

> Validación: `validate()` (invocado mediante selectComponent) espera cada
> elemento con await y, de forma concurrente, emite el evento `validate` con un
> objeto «campo → mensaje de error»; si devuelve un objeto vacío, todo es válido
> (no se adopta la semántica de reject de plus). Restablecimiento:
> `resetFields()` no modifica directamente el model externo (los datos
> controlados pertenecen a quien los usa): se dispara resetField en cada nodo
> hijo, y form-item emite el evento `reset` con el initialValue, a partir del
> cual quien lo usa reescribe el model.

<div class="sim-frame">
  <div class="lh-form">
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Usuario</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Introduce el usuario" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;"><span class="lh-form-item__required">*</span>Edad</div>
      <div class="lh-form-item__content"><input class="lh-input__inner" placeholder="Introduce la edad" /></div>
    </div>
    <div class="lh-form-item lh-form-item--right">
      <div class="lh-form-item__label" style="width: 80px;">Acuerdo</div>
      <div class="lh-form-item__content">El control del formulario se aloja en el slot por defecto</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-form id="lh-form" model="{{model}}" rules="{{rules}}" label-width="{{80}}">
  <lh-form-item label="Usuario" prop="name">
    <lh-input value="{{model.name}}" placeholder="Introduce el usuario" onInput="onNameInput"></lh-input>
  </lh-form-item>

  <lh-form-item label="Edad" prop="age">
    <lh-input-number value="{{model.age}}" onInput="onAgeInput"></lh-input-number>
  </lh-form-item>

  <lh-form-item label=" ">
    <lh-button type="primary" onClick="onValidate">Validar</lh-button>
    <lh-button onClick="onReset">Restablecer</lh-button>
  </lh-form-item>
</lh-form>
```

```ts
Page({
  data: {
    model: { name: '', age: null, agree: false },
    rules: {
      name: [
        { required: true, message: 'Introduce el usuario' },
        { min: 2, max: 8, message: 'La longitud debe estar entre 2 y 8 caracteres' },
      ],
      age: [{ required: true, message: 'Introduce la edad' }],
    },
  },
  onNameInput(e) { this.setData({ 'model.name': e.detail.value }) },
  onAgeInput(e) { this.setData({ 'model.age': e.detail.value }) },
  onValidate() {
    const form = this.selectComponent('#lh-form')
    form.validate().then((errors) => {
      // si errors es un objeto vacío, todo es válido
    })
  },
  onReset() {
    const form = this.selectComponent('#lh-form')
    form.resetFields()
    // model es un dato controlado, lo reescribe la capa externa
    this.setData({ model: { name: '', age: null, agree: false } })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model | Modelo de datos (los valores de los campos se leen por la ruta del prop) | object | `{}` |
| rules | Reglas de validación: { nombre del campo: LhFormRule[] } | object | — |
| inline | Si se usa disposición en línea | boolean | `false` |
| label-position | Posición de la etiqueta (left / right / top / bottom) | string | `right` |
| label-width | Ancho de la etiqueta (los números son px) | string / number | — |
| show-message | Si se muestran los mensajes de error de validación | boolean | `true` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Lista de lh-form-item |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onValidate | Validación completada | `{ errors }` (campo → mensaje de error; un objeto vacío significa que todo es válido) |
| onReset | Restablecimiento completado | — |

## Métodos de instancia (obtenidos mediante selectComponent)

| Método | Descripción | Retorno |
| --- | --- | --- |
| validate() | Valida todos los campos (asíncrono, sin cortocircuito) | `Promise<Record<string, string>>` |
| validateField(prop) | Valida un único campo | `Promise<Record<string, string>>` |
| resetFields() | Restablece todos los campos (dispara resetField en cada nodo hijo) | — |

## Form.Item (elemento de formulario)

`lh-form-item` es el contenedor del elemento de formulario: etiqueta (asterisco
rojo de obligatorio) + contenido (el control se aloja en el slot por defecto) +
mensaje de error. Cuando no hay un form padre, se usa la configuración de
respaldo; las props rules / labelWidth / labelPosition del propio item tienen
prioridad sobre las distribuidas a nivel de form.

```xml
<lh-form-item label="Usuario" prop="name" required>
  <lh-input value="{{model.name}}" onInput="onNameInput"></lh-input>
</lh-form-item>
```

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| prop | Nombre del campo (admite la ruta a.b; el valor se toma según la ruta del model) | string | — |
| label | Texto de la etiqueta | string | — |
| rules | Reglas a nivel de campo (si no se pasan, se retrocede a rules[prop] a nivel de form) | array | `[]` |
| required | Si es obligatorio (añade el asterisco rojo; al mismo tiempo participa en la composición de la validación) | boolean | `false` |
| label-width | Ancho de la etiqueta (si no se pasa, se retrocede al nivel de form) | string / number | — |
| label-position | Posición de la etiqueta (si no se pasa, se retrocede al nivel de form) | string | — |
| show-message | Si se muestra el mensaje de error de validación (también surte efecto a nivel de form) | boolean | `true` |
| value | Valor independiente (al pasarse, tiene prioridad sobre la lectura por la ruta del prop en el model de form) | any | — |

### Slots

| Slot | Descripción |
| --- | --- |
| default | Control del formulario |

### Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onValidate | Validación del campo completada | `{ prop, error, valid }` |
| onReset | Restablecimiento del campo | `{ prop, initialValue }` |

### Estructura de las reglas LhFormRule

| Campo | Descripción |
| --- | --- |
| required | Si es obligatorio |
| message | Mensaje de error |
| trigger | Marca del momento de activación (blur / change……; core no la interpreta, la capa UI filtra según el evento) |
| type | Validación de tipo integrada (string / number / boolean / array / email / url; los valores vacíos se omiten) |
| pattern | Validación por expresión regular (solo se aplica a valores de cadena) |
| min / max | Límite inferior / superior numérico; para cadenas / arreglos, la longitud |
| len | Longitud exacta (string / array) |
| validator | Validador personalizado: devuelve el mensaje de error y admite asincronía (Promise) |
