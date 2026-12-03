# Gráfico

Gráficos estadísticos (bar de barras / line de líneas / pie circular / donut
anular); la leyenda se puede pulsar para alternar la visibilidad de series /
sectores, y el toque muestra un tooltip (TDesign y Ant Design Mini también lo
ofrecen).

> Adaptación de la plataforma: la geometría, las escalas, la detección de
> aciertos y el formateo pasan toda por las funciones puras de share
> `core/chart`; la capa de dibujado en canvas consume la misma cadena de path
> geométrico (dibujado directo por análisis, sin depender de Path2D; el soporte
> de Path2D en el contexto canvas 2d de Alipay no está probado, R3); los colores
> del tema se resuelven mediante el computedStyle de una vista oculta
> interpretando los tokens `var(--lh-chart-*)` (en caso de fallo, una paleta de
> respaldo de la misma fuente que los tokens; el soporte de la API de la vista
> oculta figura como elemento de verificación en dispositivo R3);
> `wx.nextTick` se sustituye por `setTimeout(0)`; la animación de entrada con
> requestAnimationFrame la impulsa el nodo canvas (con degradación a setTimeout
> 16ms cuando no se soporta); el redondeo de las barras
> --lh-chart-bar-radius no se dibuja en v1 (barras en ángulo recto).

<div class="sim-frame">
  <div class="lh-chart lh-chart--line">
    <div class="lh-chart__legend">
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #2B4C7C;"></span>Ingresos</div>
      <div class="lh-chart__legend-item"><span class="lh-chart__legend-dot" style="background-color: #5B8C5A;"></span>Gastos</div>
    </div>
    <div class="lh-chart__canvas" style="height: 160px; display: flex; align-items: center; justify-content: center; color: #8A8A8A; font-size: 12px;">
      Lienzo canvas 2d (renderizado en dispositivo real)
    </div>
  </div>
  <div class="lh-chart lh-chart--empty">
    <div class="lh-chart__empty">Sin datos</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-chart
  type="line"
  data="{{lineData}}"
  height="{{260}}"
  onSelect="onSelect"
></lh-chart>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo de gráfico (bar / line / area / pie / donut) | string | `line` |
| data | Datos (labels, etiquetas de categorías + series, secuencias de datos) | object | `{ series: [] }` |
| height | Altura del lienzo (px; la anchura sigue el contenedor al 100%) | number | `320` |
| animated | Animación de entrada (impulsada por canvas rAF) | boolean | `true` |
| show-legend | Muestra la leyenda (se puede pulsar para alternar la visibilidad) | boolean | `true` |
| show-tooltip | Tooltip al tocar | boolean | `true` |
| smooth | line / area: suavizado de la polilínea (bézier cúbica monótona) | boolean | `false` |
| stack | bar / area: forma apilada | boolean | `false` |
| inner-radius | pie: proporción de radio interior (0 = circular maciza; donut usa 0.6 por defecto, valor menor) | number | `0` |
| empty-text | Texto del estado sin datos (cadena vacía toma el paquete de idioma chart.empty) | string | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onSelect | Al levantar el dedo, emite el dato alcanzado | `{ label, seriesName, value, x, y }` |
