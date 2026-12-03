# Menú de navegación

Menú de navegación vertical / horizontal (componente similar a Menu de
TDesign).

> Adaptación a la plataforma (registrada en el comentario de cabecera):
> items data-driven (label / key / disabled / children, en sustitución de
> los subcomponentes por slot); no hay hover: el modo vertical en línea es de
> **expansión tipo acordeón** (impulsado por la fuente única `toggleMenuOpen`
> de share; unique-opened abre uno solo), y los modos horizontal / colapsado
> reutilizan la capa flotante (`.lh-sub-menu__popper` + capa de interceptación
> outside fija en línea, con una posición aproximada preestablecida por
> CSS); todo el árbol se aplana en vistas de fila (AXML no tiene plantillas
> recursivas) y la sangría se compensa con `padding-left` en línea a nivel
> de fila; la navegación por teclado no está implementada (el miniprograma no
> tiene eventos de teclado). `moveMenuFocus` de share (envoltura DOM
> tabIndex, ya @deprecated) queda descartado y no se introduce.

<div class="sim-frame">
  <div class="lh-menu" style="width: 180px;">
    <div class="lh-sub-menu">
      <div class="lh-sub-menu__title" style="font-size: 13px; padding: 8px 12px;">Espacio de trabajo ▾</div>
      <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px 8px 28px;">Vista general</div>
      <div class="lh-menu-item lh-menu-item--active" style="font-size: 13px; padding: 8px 12px 8px 28px;">Análisis</div>
    </div>
    <div class="lh-menu-item" style="font-size: 13px; padding: 8px 12px;">Ajustes del sistema</div>
    <div class="lh-menu-item lh-menu-item--disabled" style="font-size: 13px; padding: 8px 12px;">Salir</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-menu active="{{active}}" items="{{items}}" onSelect="onSelect"></lh-menu>
```

```ts
Page({
  data: {
    active: '1-1',
    items: [
      { key: '1', label: 'Espacio de trabajo', children: [{ key: '1-1', label: 'Vista general' }] },
      { key: '2', label: 'Ajustes del sistema' },
    ],
  },
  onSelect(e) { this.setData({ active: e.detail.key }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Elementos del menú (key / label / disabled / children) | array | `[]` |
| mode | Modo (vertical / horizontal) | string | `vertical` |
| collapse | Colapsado (solo vertical; barra estrecha + submenú flotante) | boolean | `false` |
| active | Key activada actualmente (controlado) | string / number | — |
| open-keys | Keys de los submenús desplegados (controlado; si no se pasa, se gestiona internamente) | array | — |
| unique-opened | Expansión mutuamente excluyente de los submenús | boolean | `false` |
| z-index | Nivel de la capa flotante (si no se establece, pasa por la configuración global) | number | Configuración global |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onSelect | Pulsación de un elemento del menú | `{ key, item, path }` |
| onOpenChange | Desplegado / plegado de un submenú | `{ openKeys, key, opened }` |
