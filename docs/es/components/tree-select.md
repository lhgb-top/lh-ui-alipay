# Selector en árbol

Selector en árbol formado por un disparador + un panel lh-tree embebido
(TDesign / Ant Design Mini lo ofrecen).

> Adaptación de plataforma: share core no tiene un módulo tree-select; es
> isomorfo a los extremos wxapp / uniapp (toda la lógica pura del árbol consume
> las funciones puras de core/tree dentro de lh-tree; este componente no hace
> ninguna copia y combina el lh-tree embebido mediante una ruta relativa json
> usingComponents); el panel se posiciona dentro del árbol de componentes con un
> estilo fixed inline (sin root-portal) + medición con SelectorQuery + la
> matemática pura del popper de share (la anchura sigue al disparador); el panel
> se controla con a:if: cada vez que se abre, el árbol se vuelve a montar tomando
> el valor actual como valor inicial de default-*-keys (el árbol interno no es
> controlado; al reabrir se reconstruye y se refleja el valor actual). En
> selección simple, al pulsar un nodo se selecciona y se cierra; en selección
> múltiple el marcado se realiza con checkbox (con cascada padre-hijo). El evento
> update:model-value de wxapp se traslada a change en esta plataforma.

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <div class="lh-tree-select__value">Este de China / Zhejiang</div>
      <span class="lh-iconfont lh-iconfont--arrow-down lh-tree-select__arrow"></span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tree-select
  model-value="{{value}}"
  data="{{treeData}}"
  placeholder="Selecciona la región"
  onChange="onChange"
></lh-tree-select>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos del árbol (key / label / children / disabled) | array | `[]` |
| model-value | Valor actual (string en selección simple / string[] en selección múltiple) | string / string[] | `null` |
| multiple | Selección múltiple (muestra casillas, con cascada padre-hijo) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| placeholder | Texto de marcador de posición | string | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onChange | Cambio de la selección | `{ value }` |
