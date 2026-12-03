# SkeletonItem (elemento de esqueleto)

Bloque de marcador de posición de esqueleto de vista única (variantes text / rect /
circle), para usarse de forma independiente al ensamblar escenarios de esqueleto a
medida; para esqueletos completos (líneas + avatar) usa lh-skeleton.

> Adaptación del dispositivo: los estilos reutilizan share styles/skeleton (el acss lo
> genera build-styles bajo el alias skeleton, mismo origen que lh-skeleton).

<div class="sim-frame">
  <div class="demo-row">
    <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 180px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--rect" style="width: 96px; height: 60px;"></div>
    <div class="lh-skeleton-item lh-skeleton-item--circle" style="width: 48px; height: 48px;"></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-skeleton-item variant="rect" style="width: 96px; height: 60px;"></lh-skeleton-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| variant | Forma del bloque marcador (text / rect / circle) | string | `text` |
| animated | Si la animación (shimmer) está activa | boolean | `true` |
