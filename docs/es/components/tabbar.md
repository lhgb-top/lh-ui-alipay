# Barra de pestañas inferior

Navegación inferior a nivel de aplicación: índice del elemento activo (`model-value`
controlado), icono + texto e insignia (números mayores que 99 como `99+` / punto).
Altura de 50px, `fixed` pegado al fondo (z-index 1050, por encima de navbar, por debajo
de floating-panel y de la pila de capas emergentes); el relleno del área segura está
activado por defecto. La limitación del índice activo, el formato de la insignia, los
nombres de clase y las etiquetas de accesibilidad pasan por funciones puras de share
core. No integra enrutamiento (siguiendo el precedente de la familia: solo emite
eventos; la forma de navegar se muestra en el ejemplo de abajo).

> **Diferencias de plataforma (registradas)**: el nombre de evento `update:modelValue`
> con dos puntos no se puede enlazar en AXML con la forma `on` + camelCase (registro
> existente en este repositorio); la capa del componente sigue haciendo
> `triggerEvent('update:modelValue')` para mantener el contrato de nombres de evento de
> las seis plataformas, y además emite `select` (`detail: { index }`) como canal
> equivalente de reescritura enlazable en AXML: **en esta plataforma se recomienda
> enlazar `onSelect` para reescribir `model-value`**.
> Los iconos van por clases semánticas de iconfont; el icono del estado activo es
> `activeIcon` (con respaldo en `icon`).

## Uso básico

Uso controlado: `model-value` enlaza el índice activo y `onSelect` lo reescribe:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}" onSelect="onSelect"></lh-tabbar>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Inicio', icon: 'home', activeIcon: 'home-fill' },
      { text: 'Pedidos', icon: 'order', badge: 5 },
      { text: 'Mensajes', icon: 'message', dot: true },
      { text: 'Mi cuenta', icon: 'user' },
    ],
  },
  onSelect(e) {
    this.setData({ active: e.detail.index })
  },
})
```

## Insignia y punto

- `badge` como número: `>99` muestra `99+`, `1-99` muestra el número, `0` o valores
  negativos no se renderizan;
- cuando se pasan a la vez `badge` y `dot`, `badge` tiene prioridad; `badge: true`
  equivale al punto.

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [
  { text: 'Pedidos', icon: 'order', badge: 120 },   // muestra 99+
  { text: 'Mensajes', icon: 'message', dot: true }, // punto
  { text: 'Novedades', icon: 'star', badge: true }, // punto (badge tiene prioridad)
]
```

## Elemento deshabilitado

`disabled` lo muestra en gris y la pulsación no emite el evento:

```xml
<lh-tabbar items="{{items}}" model-value="{{active}}"></lh-tabbar>
```

```ts
items: [{ text: 'Inicio', icon: 'home' }, { text: 'Promociones', icon: 'gift', disabled: true }]
```

## No fijo y área segura

`fixed` / `placeholder` / `safe-area-inset-bottom` son `true` por defecto;
al anidarlo en el flujo de la página se desactivan los tres:

```xml
<lh-tabbar
  items="{{items}}"
  model-value="{{active}}"
  fixed="{{false}}"
  placeholder="{{false}}"
  safe-area-inset-bottom="{{false}}"
></lh-tabbar>
```

## Enrutamiento (referencia)

tabbar no integra enrutamiento; el uso habitual es: en `onSelect` se salta a la página
destino según el índice y la página reescribe `model-value` en `onShow` para mantener
el estado activo sincronizado.

## Accesibilidad

Nodo raíz `aria-role="tablist"`; a nivel de elemento `aria-role="tab"` +
`aria-selected`; el nombre accesible es «{text}, elemento {n}» (al elemento activo se
le añade «actual»; fuente única en share `getTabbarItemAria`).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Índice del elemento activo (controlado; se limita al rango y, si no se pasa, vuelve a cero) | `number` | `undefined` |
| items | Lista de elementos de la pestaña | `LhTabbarItem[]` | `[]` |
| fixed | Fijado al fondo | `boolean` | `true` |
| placeholder | Marcador de posición con fixed para evitar el colapso | `boolean` | `true` |
| safe-area-inset-bottom | Relleno del área segura inferior | `boolean` | `true` |

### LhTabbarItem

| Campo | Descripción | Tipo |
| --- | --- | --- |
| text | Texto de la pestaña | `string` |
| icon | Nombre del icono | `string` |
| activeIcon | Nombre del icono del estado activo (si no se pasa, usa icon) | `string` |
| dot | Indicador de punto (mutuamente excluyente con badge) | `boolean` |
| badge | Insignia numérica (>99 muestra 99+; `true` equivale al punto) | `number \| true` |
| disabled | Deshabilita el elemento | `boolean` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:modelValue | Reescritura controlada (no se puede enlazar en AXML; diferencia registrada) | `{ index: number }` |
| select | Cambio de elemento (canal de reescritura recomendado para enlazar) | `{ index: number }` |
