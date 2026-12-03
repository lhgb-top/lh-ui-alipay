# Menciones

Campo de entrada de menciones con @: al escribir una @ al final del texto se
dispara el panel de candidatos; al seleccionar se reescribe
`prefix + label + espacio` (tanto TDesign como Ant Design Mini lo
proporcionan).

> Adaptación a la plataforma: la posición del cursor no se puede leer (el
> onInput del input del miniprograma no aporta el cursor); siempre se toma el
> final del texto como cursor (solo se admite «disparar una @ al final del
> texto», el mismo criterio que la rama MP de uniapp); se recomienda que el
> panel se posicione dentro del árbol del componente con un style fixed en
> línea + medición con SelectorQuery + la matemática pura del popper de
> share; la navegación por teclado no está integrada (el miniprograma no
> tiene eventos de teclado). El evento update:model-value se expresa en este
> extremo con change, al igual que en wxapp (los nombres con guion y dos
> puntos no se pueden enlazar en AXML).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Hola @Zhang San " readonly />
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-mentions
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Escribe @ para activar una mención"
  onChange="onChange"
  onSelect="onSelect"
></lh-mentions>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Texto actual (incluidos los fragmentos con @) | string | `''` |
| options | Miembros candidatos (label se reescribe en el texto; value es el identificador de máquina; puede llevar disabled) | array | `[]` |
| prefix | Carácter disparador | string | `@` |
| placeholder | Marcador de posición | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| multiline | Multilínea (forma textarea) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Variación del texto | `{ value }` |
| onSelect | Candidato seleccionado | `{ option }` |
| onVisibleChange | Mostrar / ocultar del panel | `{ visible }` |
