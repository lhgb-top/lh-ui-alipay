# Barra de avisos

Barra de aviso horizontal: anuncio con desplazamiento de marquesina
(`mode="roll"`) o visualización estática (`mode="none"`), con icono de aviso
a la izquierda y botón de cierre; cuando el texto separado por `\n` ocupa
varias líneas, estas se van rotando una a una. Toda la geometría del
desplazamiento (si hay desbordamiento, la conversión de la duración, el
número de copias para el bucle sin saltos y el retraso de la primera
reproducción) son funciones puras de share; en el extremo, el avance
fotograma a fotograma de `transform: translateX` se impulsa con setData (el
reinicio / la rotación de la animación CSS del miniprograma no es
controlable).

> **Diferencia de plataforma (registrada)**: el desplazamiento se orquesta
> según el contrato de share como «entra por el borde derecho → sale por el
> borde izquierdo» (la distancia de una ronda = ancho del contenido + ancho
> del contenedor; la duración se calcula con `noticeRollDurationMs` de
> share); el paso de fotograma es de ≈ 30fps (compromiso de rendimiento del
> extremo); el texto del modo de desplazamiento se fija primero con setData
> en la forma duplicada de `noticeLoopText` de share (tras confirmar la
> re-renderización se vuelve a medir el ancho del contenido). Si fallara
> cualquier eslabón de la medición → visualización estática (la ruta de
> degradación debe conservarse). El evento `replay` se emite en cada
> repetición de la ronda del bucle (con varias líneas, es la señal de
> rotación); el cierre es un estado interno del extremo (evento `close` +
> ocultación; se restablece cuando cambian las props).

## Uso básico

```xml
<lh-notice-bar text="Aviso de cambio de precios: todos los componentes con estética de tinta china, desde un 20% de descuento; la oferta termina a final de mes."></lh-notice-bar>
```

## Rotación de varias líneas, una a una

El texto separado por `\n` se desplaza línea a línea (tras cada `replay` se
pasa a la siguiente línea y se vuelve a la primera al terminar el bucle):

```xml
<lh-notice-bar text="{{ 'Aviso de mantenimiento del sistema: esta noche de 22:00 a 23:00\nYa está publicada la nueva versión de los componentes; pruébala' }}"></lh-notice-bar>
```

## Modo estático

Con `mode="none"` no hay desplazamiento (si el contenido se desborda, se
trunca según los estilos):

```xml
<lh-notice-bar text="Aviso estático" mode="none"></lh-notice-bar>
```

## Velocidad y retraso de la primera reproducción

`speed` es la velocidad de desplazamiento (px/s; 60 por defecto); `delay` es
el retraso de la primera reproducción (ms; 1000 por defecto):

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}"></lh-notice-bar>
```

## Icono izquierdo y botón de cierre

```xml
<lh-notice-bar text="{{text}}" left-icon="sound" closeable="{{true}}" onClose="onNoticeClose"></lh-notice-bar>
```

```ts
Page({
  onNoticeClose() {
    // El cierre es una ocultación interna del extremo;
    // cuando cambian las props (por ejemplo, al cambiar el texto) se restablece la visualización
  },
})
```

## Repetición manual

Mediante `selectComponent` se invoca `replay()` para restablecer la rotación
y volver a medir la orquestación:

```ts
this.selectComponent('#notice').replay()
```

## Accesibilidad

El nodo raíz lleva `aria-role="region"` + `aria-label` (el texto que se está
anunciando; `getNoticeBarAria` de share actúa como respaldo).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| text | Texto del anuncio (con `\n`, varias líneas rotan una a una) | `string` | `''` |
| mode | Modo de anuncio | `'roll' \| 'none'` | `'roll'` |
| speed | Velocidad de desplazamiento px/s | `number` | `60` |
| delay | Retraso de la primera reproducción ms | `number` | `1000` |
| closeable | Botón de cierre a la derecha | `boolean` | `false` |
| left-icon | Nombre del icono de aviso izquierdo | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| close | Pulsación del botón de cierre (ocultación interna del extremo) | Ninguno |
| replay | Repetición de cada ronda del bucle (señal de rotación entre líneas) | Ninguno |

## Métodos

| Método | Descripción |
| --- | --- |
| replay | Repetición manual: restablece el índice de rotación y el estado de cierre interno del extremo, y vuelve a medir la orquestación |
