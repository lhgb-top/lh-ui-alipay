# Icono

Los miniprogramas no admiten `<svg>`; los iconos usan una **fuente iconfont**
(incrustada en base64, autosuficiente, sin dependencia de archivos de fuente).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Antes de usarlo, hay que importar `@lh-ui/alipay/dist/icon/iconfont.acss` en
> `app.acss` (consulta la documentación de instalación).

## Tamaño

Cuando `size` es un valor numérico, se renderiza en px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Color

El color se pasa con `style` inline (ACSS no tiene semántica de herencia de
currentColor, por lo que no se puede transmitir el color mediante una class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| name | Nombre del icono (lista `LH_ICON_SVGS_CONST` de share) | string | — |
| size | Tamaño (número en px) | number / string | Hereda el tamaño de fuente |
| color | Color (valor CSS color) | string | Hereda el color |

## Notas

La fuente de los iconos está en `src/core/icon/svgs.ts` de `@lh-ui/share`, y
este repositorio la compila a un ttf base64 con `build:iconfont`; para añadir
iconos, modifica share y vuelve a ejecutar la construcción.
