# Barra de progreso

Barra de progreso lineal: pista + segmento rellenado + texto del porcentaje;
color / estado / grosor de línea configurables.

> Adaptación del extremo: `type="circle"` usa **dibujo real con canvas 2d**
> (anillo base + arco de progreso; dpr converge las coordenadas lógicas; en las
> bibliotecas base antiguas sin nodo canvas 2d se omite en silencio). El
> `strokeStyle` de canvas no resuelve `var(--lh-*)`: el color explícito de
> `color` tiene prioridad; si no se establece, se toma la constante de respaldo
> del token del tema claro según el status, y **el color del arco no cambia con
> `.dark` en modo oscuro** (para modo oscuro, transmite `color`
> explícitamente). `color` solo admite cadenas (AXML no puede enlazar
> funciones); la forma de función y el texto personalizado de `format` no son
> compatibles en el extremo; el texto pasa fijamente por el redondeo del
> porcentaje.

<div class="sim-frame">
  <div style="padding-top: 12px; display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 70%; background-color: var(--lh-color-primary, #4d7cff);"></div>
      </div>
      <div class="lh-progress__text">70%</div>
    </div>
    <div class="lh-progress lh-progress--success">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%;"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
    <div class="lh-progress lh-progress--exception">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 55%;"></div>
      </div>
      <div class="lh-progress__text">55%</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-progress percentage="{{percent}}"></lh-progress>
<lh-button size="small" onClick="onAdd">+10%</lh-button>
```

```ts
Page({
  data: { percent: 30 },
  onAdd() {
    const next = Math.min((this.data.percent as number) + 10, 100)
    this.setData({ percent: next })
  },
})
```

El porcentaje se limita (clamp) a 0-100 mediante `clampPercent` de share;
cuando `percentage` alcanza 100, el estado se deduce automáticamente como
`success`.

## Color y estado personalizados

```xml
<lh-progress percentage="70" color="#7232dd"></lh-progress>
<lh-progress percentage="55" status="exception"></lh-progress>
<lh-progress percentage="75" status="warning"></lh-progress>
```

La cadena de `color` tiene prioridad sobre el color del estado; cuando `status`
se especifica explícitamente, ya no se aplica la deducción automática de
success al alcanzar 100.

## Grosor de línea y texto oculto

```xml
<lh-progress percentage="60" stroke-width="16"></lh-progress>
<lh-progress percentage="60" show-text="{{false}}"></lh-progress>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| percentage | Porcentaje de progreso (0-100, limitado) | number | `0` |
| type | Tipo (line / circle; circle es dibujo real con canvas 2d) | string | `line` |
| status | Estado (normal / success / warning / exception; 100 deduce success automáticamente) | string | `normal` |
| color | Color de la barra de progreso (cadena; no admite funciones) | string | — |
| stroke-width | Grosor de la línea (en la forma line es la altura en px) | number | `6` |
| width | Ancho del lienzo circle (la forma line no lo consume; se conserva para alinear la API) | number | `126` |
| show-text | Si se muestra el texto del porcentaje | boolean | `true` |

## Events

El componente es puramente de visualización; no emite eventos.
