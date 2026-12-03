# Árbol

Árbol basado en datos: la expansión / selección / marcado se controla totalmente
mediante conjuntos de claves (`expanded-keys` / `selected-keys` /
`checked-keys`); la cascada del marcado (descendientes + retroceso a los
ancestros) la soportan funciones puras de share core.

> Nota de plataforma: la flecha de expansión es el carácter ▸ + la clase de
> rotación `--expanded`; la casilla es un elemento CSS puro (el pseudo-elemento
> `::after` de `__checkbox` dibuja el visto / la barra de la selección parcial).
> La carga diferida (callback load), el desplazamiento virtual y la navegación
> por teclado no son compatibles en la plataforma (las properties no pueden
> recibir funciones / no hay eventos de teclado); las listas largas se
> presuponen con `max-height` + scroll-view.

<div class="sim-frame">
  <div class="lh-tree" style="padding: 12px; font-size: 13px;">
    <div class="lh-tree-node" style="padding-left: 8px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Departamento A</span>
    </div>
    <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 26px;">
      <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
      <span class="lh-tree-node__label">Equipo de I+D</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
      <span class="lh-tree-node__label">Frontend</span>
    </div>
    <div class="lh-tree-node lh-tree-node--leaf" style="padding-left: 44px;">
      <span class="lh-tree-node__placeholder"></span>
      <span class="lh-tree-node__checkbox lh-tree-node__checkbox--indeterminate"></span>
      <span class="lh-tree-node__label">Backend</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tree
  data="{{treeData}}"
  default-expanded-keys="{{['1']}}"
  onExpand="onExpand"
  onSelect="onSelect"
></lh-tree>
```

```ts
Page({
  data: {
    treeData: [
      {
        key: '1',
        label: 'Departamento A',
        children: [
          { key: '1-1', label: 'Equipo de I+D', children: [{ key: '1-1-1', label: 'Frontend' }] },
          { key: '1-2', label: 'Equipo de producto' },
        ],
      },
    ],
  },
  onExpand(event) {
    console.log('expand', event.detail?.key, event.detail?.expandedKeys)
  },
  onSelect(event) {
    console.log('select', event.detail?.key, event.detail?.selectedKeys)
  },
})
```

Al pulsar el cuerpo del nodo se disparan a la vez la expansión y la selección
(`expand-on-click-node` controla la parte de la expansión, por defecto true);
al pulsar la flecha solo se alterna la expansión. En modo controlado se pasan
los arrays `expanded-keys` / `selected-keys` / `checked-keys`; en caso
contrario se usa el estado interno del componente (`default-*` son los valores
iniciales).

## Marcado y desvinculación padre-hijo

```xml
<lh-tree
  data="{{treeData}}"
  show-checkbox
  default-checked-keys="{{['1-1-1']}}"
  onCheck="onCheck"
></lh-tree>

<lh-tree data="{{treeData}}" show-checkbox check-strictly></lh-tree>
```

Por defecto hay vinculación padre-hijo (la selección parcial se dibuja con una
barra en un pseudo-elemento CSS); con `check-strictly` cada elemento es
independiente y tiene dos estados.

## Contenedor de desplazamiento

```xml
<lh-tree data="{{treeData}}" max-height="200"></lh-tree>
```

Al definir `max-height` se renderiza un scroll-view con desplazamiento vertical
como respaldo para listas largas.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos del árbol (key / label / children / disabled / isLeaf?; si no se pasa isLeaf, el estado de hoja se deduce de la presencia de children) | array | `[]` |
| show-checkbox | Si se muestran las casillas de marcado | boolean | `false` |
| multiple | Si la selección es múltiple (con false, la pulsación es excluyente) | boolean | `false` |
| expand-on-click-node | Si al pulsar el cuerpo del nodo se dispara la expansión | boolean | `true` |
| default-expanded-keys | Claves expandidas iniciales (no controlado) | array | `[]` |
| expanded-keys | Claves expandidas (al pasar un array es controlado) | array | — |
| default-selected-keys | Claves seleccionadas iniciales | array | `[]` |
| selected-keys | Claves seleccionadas (al pasar un array es controlado) | array | — |
| default-checked-keys | Claves marcadas iniciales | array | `[]` |
| checked-keys | Claves marcadas (al pasar un array es controlado) | array | — |
| check-strictly | Sin vinculación padre-hijo | boolean | `false` |
| disabled | Deshabilita todo el árbol | boolean | `false` |
| max-height | Altura máxima del contenedor (los numéricos se complementan con px; al definirla se activa scroll-view) | number / string | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onExpand | Alternancia de expansión | `{ key, expanded, expandedKeys }` |
| onSelect | Alternancia de selección | `{ key, node, selectedKeys }` |
| onCheck | Alternancia de marcado | `{ key, node, checkedKeys }` |
