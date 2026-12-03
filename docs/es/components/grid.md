# Rejilla

Rejilla CSS Grid de 24 columnas: contenedor `lh-row` + columna `lh-col`.

> Diferencia entre extremos: los puntos de interrupción responsivos (xs~xl) no
> se exponen: el miniprograma no tiene matchMedia (el extremo MP de uniapp
> también se degrada de forma fija a xs); `gutter` (espaciado entre columnas) se
> pospone (en el extremo uniapp se distribuye mediante provide/inject, mecanismo
> del que carece el miniprograma).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Desplazamiento de columnas y alineación

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| justify | Distribución en el eje principal (start / center / end / space-between / space-around) | string | `start` |
| align | Alineación en el eje transversal (top / middle / bottom; center es un alias de compatibilidad de middle) | string | `top` |
| wrap | Si se ajusta de línea | boolean | `true` |

## Row Slots

| Slot | Descripción |
| --- | --- |
| default | Columnas de la rejilla (lh-col) |

## Col Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| span | Número de columnas que ocupa (sistema de 24 columnas; 0 = no ocupa columnas, solo posicionamiento) | number | `24` |
| offset | Número de columnas de desplazamiento a la izquierda | number | `0` |
| push | Número de columnas de traslación a la derecha | number | `0` |
| pull | Número de columnas de traslación a la izquierda | number | `0` |

## Col Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la columna |
