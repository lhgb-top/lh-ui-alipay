# Paginación

Cuando la cantidad de datos es excesiva, se usa la paginación para
descomponerlos. El intervalo de páginas (con puntos suspensivos) y la limitación
(clamp) pasan íntegramente por funciones puras de share core; el cambio del
número de elementos por página se soporta sobre el `<picker mode="selector">`
nativo de Alipay.

> Doble modo controlado / no controlado: si la capa exterior transmite
> `current`, el valor interno se sincroniza (controlado); si no se transmite, el
> valor interno impulsa el renderizado. La entrada de salto de página usa
> «borrador de edición + envío único al perder el foco / confirmar»; las cadenas
> vacías y los números no válidos no provocan salto. El paso de página
> adelante / atrás y los botones de página son vistas dibujadas a mano cuya
> pulsación se intercepta en los límites para expresar la deshabilitación.

<div class="sim-frame">
  <div class="lh-pagination">
    <span class="lh-pagination__total">Total de 120 elementos</span>
    <div class="lh-pagination__btn">‹</div>
    <div class="lh-pagination__pages">
      <div class="lh-pagination__btn lh-pagination__page--active">1</div>
      <div class="lh-pagination__btn">2</div>
      <div class="lh-pagination__btn">3</div>
      <div class="lh-pagination__btn">4</div>
      <div class="lh-pagination__btn">5</div>
      <span class="lh-pagination__ellipsis">•••</span>
      <div class="lh-pagination__btn">12</div>
    </div>
    <div class="lh-pagination__btn">›</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-pagination total="{{120}}" current="{{current}}" onChange="onPageChange"></lh-pagination>
```

```ts
Page({
  data: { current: 1 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
})
```

## Función completa

```xml
<lh-pagination
  total="{{120}}"
  page-size="{{pageSize}}"
  current="{{current}}"
  page-sizes="{{[10, 20, 30, 40]}}"
  show-total
  show-size-changer
  show-jumper
  onChange="onPageChange"
  onSizeChange="onSizeChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 1, pageSize: 10 },
  onPageChange(e) { this.setData({ current: e.detail.current }) },
  onSizeChange(e) {
    // se recomienda que page-size sea reescrito de forma controlada por la capa exterior
    this.setData({ pageSize: e.detail.size, current: 1 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| total | Número total de datos | number | `0` |
| page-size | Número de elementos por página | number | `10` |
| current | Página actual (desde 1; si no se transmite, es no controlado) | number | — |
| page-sizes | Opciones del número de elementos por página | array | `[10, 20, 30, 40]` |
| show-total | Si se muestra el total de elementos | boolean | `false` |
| show-size-changer | Si se muestra el cambiador de elementos por página (picker) | boolean | `false` |
| show-jumper | Si se muestra la entrada de salto de página | boolean | `false` |
| simple | Modo compacto | boolean | `false` |
| disabled | Si se deshabilita | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Cambio de la página actual (ruta v-model) | `{ value }` |
| onChange | Cambio de la página actual | `{ current }` |
| onSizeChange | Cambio del número de elementos por página | `{ size }` |
