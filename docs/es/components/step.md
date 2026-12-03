# Step (paso)

Nodo de barra de pasos independiente (icono de círculo + título / descripción), se usa
con el contenedor data-driven lh-steps o se ensambla de forma independiente.

> Adaptación del dispositivo: en wxapp los parámetros de posición (index / status /
> clickable / lineLast) los entrega el contenedor mediante parent relations; en el lado
> Alipay el contenedor es un componente único data-driven por items (sin superficie de
> relations), por lo que este componente utiliza **props declarativas independientes** y
> al pulsar emite select directamente para que el usuario reescriba current del contenedor.

<div class="sim-frame">
  <div class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish">
      <div class="lh-steps__head"><div class="lh-steps__icon">✓</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Pedido</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--process">
      <div class="lh-steps__head"><div class="lh-steps__icon">2</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Pago</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait">
      <div class="lh-steps__head"><div class="lh-steps__icon">3</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Envío</div></div>
    </div>
    <div class="lh-steps__item lh-steps__item--wait lh-steps__item--line-last">
      <div class="lh-steps__head"><div class="lh-steps__icon">4</div></div>
      <div class="lh-steps__main"><div class="lh-steps__title">Recepción</div></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-step title="Pago" description="Esperando el pago" index="{{1}}" status="process" clickable onSelect="onSelect"></lh-step>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título | string | `''` |
| description | Texto de descripción | string | `''` |
| icon | Icono personalizado (máxima prioridad en la cadena de respaldo; después caen al ✓ de finish / al ✕ de error / al número de paso, por orden) | string | `''` |
| index | Número de paso (desde 0; sirve para el respaldo del icono y para el parámetro de select) | number | `-1` |
| status | Estado del paso (wait / process / finish / error) | string | `wait` |
| clickable | Se puede pulsar (al pulsar emite select) | boolean | `false` |
| line-last | Elemento al final de la línea (la línea de conexión se elimina con la clase --line-last) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onSelect | Pulsación (cuando clickable) | `{ index }` |
