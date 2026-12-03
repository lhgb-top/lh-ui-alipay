# Línea de tiempo

Presenta de forma visual la información de un flujo temporal. Los datos de los
nodos van por la prop `items` (basada en datos, en sustitución de subcomponentes
por slot); la línea de conexión y los puntos los dibujan los estilos share; es
un componente puramente visual, sin eventos.

> El punto de nodo personalizado (slot dot) no se entrega en la plataforma; de
> forma uniforme es el punto de los estilos share. Tipos semánticos de nodo:
> primary / success / warning / danger; hollow produce un nodo hueco.

<div class="sim-frame">
  <div class="lh-timeline lh-timeline--alternate">
    <div class="lh-timeline__item lh-timeline__item--success">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01 10:00</div>
        <div class="lh-timeline__content">Solicitud enviada</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--danger">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-03 09:12</div>
        <div class="lh-timeline__content">Revisión rechazada: faltan materiales</div>
      </div>
    </div>
    <div class="lh-timeline__item lh-timeline__item--hollow">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__content">Esperando reenvío</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-timeline items="{{items}}"></lh-timeline>
```

```ts
Page({
  data: {
    items: [
      { content: 'Solicitud enviada', timestamp: '2026-11-01 10:00', type: 'primary' },
      { content: 'Revisión aprobada', timestamp: '2026-11-02 15:30', type: 'success' },
      { content: 'Revisión rechazada: faltan materiales', timestamp: '2026-11-03 09:12', type: 'danger' },
      { content: 'Esperando reenvío', timestamp: '2026-11-04 08:00', hollow: true },
    ],
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| items | Datos de los nodos (timestamp / content / type / hollow) | array | `[]` |
| mode | Modo de diseño (left a la izquierda / alternate alternando izquierda y derecha) | string | `left` |

## Events

Ninguno (componente puramente visual).
