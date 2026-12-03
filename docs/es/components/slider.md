# Deslizador

Selección de un valor por arrastre dentro de un intervalo numérico dado; admite marcas
de graduación, modo intervalo (doble deslizador) y deshabilitado.

> value es controlado: el arrastre emite el evento `input` y soltar emite el evento
> `change`; el usuario debe reescribir value para un control total (igual que lh-input).
> El dispositivo no tiene teclado ni ratón: el arrastre se maneja con touch events;
> onTouchStart cachea el boundingClientRect de la pista (createSelectorQuery) y move
> calcula el porcentaje a partir del caché. catchTouchMove intercepta el desplazamiento
> de la página. La orientación vertical no es compatible en este dispositivo.

<div class="sim-frame">
  <div class="lh-slider">
    <div class="lh-slider__track">
      <div class="lh-slider__bar" style="left: 0; width: 30%;"></div>
      <div class="lh-slider__button-wrapper" style="left: 30%;">
        <div class="lh-slider__button"></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-slider value="{{value}}" onInput="onInput"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onInput(e) { this.setData({ value: e.detail.value }) },
})
```

## Modo intervalo

```xml
<lh-slider value="{{range}}" range onInput="onRangeInput"></lh-slider>
```

```ts
Page({
  data: { range: [20, 60] },
  onRangeInput(e) { this.setData({ range: e.detail.value }) },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor actual (en modo range es [inicio, fin]; null converge a min) | number / [number, number] | `null` |
| min | Valor mínimo | number | `0` |
| max | Valor máximo | number | `100` |
| step | Tamaño del paso | number | `1` |
| disabled | Si está deshabilitado | boolean | `false` |
| range | Si es modo intervalo (doble deslizador) | boolean | `false` |
| show-input | Si se muestra el valor actual a la derecha | boolean | `false` |
| size | Tamaño (small / medium / large) | string | Configuración global o `medium` |
| marks | Marcas de graduación ({ valor: texto }) | object | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onInput | Cambio de valor durante el arrastre (ruta v-model) | `{ value }` |
| onChange | Valor confirmado al soltar | `{ value }` |
