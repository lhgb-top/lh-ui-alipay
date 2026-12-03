# TimelineItem (elemento de línea de tiempo)

Nodo independiente de línea de tiempo (punto + marca de tiempo + contenido) que
se usa junto con el contenedor basado en datos lh-timeline o se ensambla por
separado.

> Adaptación de plataforma: los parámetros de posición de wxapp (side / isLast /
> mode) los envía el contenedor vía parent relations; en la plataforma de Alipay
> el contenedor es un único componente basado en datos items (sin superficie de
> registro relations), por lo que este componente usa **props declarativas
> independientes**. La línea de conexión y el punto los dibujan los estilos
> share (pseudo-elementos + clases).

<div class="sim-frame">
  <div class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 09:00</div>
        <div class="lh-timeline__content">Pedido creado</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 10:30</div>
        <div class="lh-timeline__content">Pago exitoso</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--last">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-14 15:20</div>
        <div class="lh-timeline__content">Pedido cerrado</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-timeline-item timestamp="2026-11-14 10:30" type="success">Pago exitoso</lh-timeline-item>
<lh-timeline-item timestamp="2026-11-14 15:20" is-last="{{true}}">Pedido cerrado</lh-timeline-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| timestamp | Texto de la marca de tiempo | string | `''` |
| type | Tipo semántico del nodo (primary / success / warning / danger; vacío = color principal por defecto) | string | — |
| hollow | Nodo hueco | boolean | `false` |
| side | Lado del nodo (left / right; en modo alternate lo calcula el consumidor) | string | `left` |
| mode | Modo del contenedor (left / alternate; contrato registrado, la clase se expresa vía side) | string | `left` |
| is-last | Último elemento (la línea de conexión se oculta con la clase --last) | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del nodo |
| dot | Punto personalizado del nodo |
