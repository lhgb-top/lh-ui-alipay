# Cuenta regresiva

Cuenta regresiva en tiempo real: impulsada por la diferencia del reloj de
pared (sin desviación al cambiar a segundo plano); admite tanto la
visualización controlada directa como el modo no controlado que avanza por
sí mismo, con los tokens de formateo `DD / HH / mm / ss / S`. La lógica
pura consume `@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Visualización controlada directa

El evento de reescritura va unificado por `bindChange` (criterio establecido
en este repositorio: el nombre de evento update:model-value con guion y dos
puntos no se puede enlazar en camelCase dentro de AXML).

```xml
<lh-countdown model-value="{{controlled}}" bindChange="onChange" bindFinish="onFinish"></lh-countdown>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Milisegundos restantes (visualización controlada directa: el componente no avanza por sí mismo) | `number` | — |
| time | Duración total no controlada en ms (tras el montaje avanza por sí mismo con auto-start) | `number` | — |
| format | Cadena de formateo (tokens `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Comienza automáticamente tras el montaje en modo no controlado | `boolean` | `true` |
| millisecond | Refresco fotograma a fotograma (recomendado cuando se muestra la posición de milisegundos) | `boolean` | `false` |
| disabled | Deshabilitado (se atenúa y se pausa la cuenta) | `boolean` | `false` |
| aria-label | Nombre de accesibilidad (si no se pasa, toma el texto formateado) | `string` | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Variación de los milisegundos restantes (callback en cada paso no controlado; la reescritura controlada también va por este evento) | `{ value }` |
| finish | La cuenta regresiva llega a cero | — |

## Accesibilidad

- El elemento raíz lleva `aria-role="timer"`; el nombre accesible toma
  `aria-label` o el texto formateado
