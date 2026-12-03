# CollapseItem (elemento plegable)

Elemento de panel plegable independiente (cabecera + flecha + área de
contenido); se usa con el contenedor controlado por datos lh-collapse o se
combina libremente.

> Adaptación de la plataforma: en wxapp el estado de expansión lo envía el
> contenedor a través de relations (applyCollapseContext) y la pulsación
> remonta el key por relations para que el contenedor lo conmute; en la
> plataforma de Alipay el contenedor es un único componente controlado por
> datos items (sin superficie de registro de relations), por lo que este
> componente pasa a ser un **componente declarativo independiente**:
> `expanded` lo envía directamente quien lo usa, y la pulsación en la cabecera
> emite `toggle { key }` para que quien lo usa lo reescriba. No se integra la
> transición de altura (con a:if se abre y cierra directamente).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Primer elemento <span class="lh-collapse__arrow">▾</span></div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content" style="font-size: 13px;">Este es el contenido plegable del primer elemento.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">Segundo elemento (plegado) <span class="lh-collapse__arrow">▾</span></div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-collapse-item title="Primer elemento" name="1" expanded="{{expanded}}" onToggle="onToggle">
  Contenido plegable
</lh-collapse-item>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título (texto de respaldo del slot title) | string | `''` |
| disabled | Deshabilitado (no se puede plegar) | boolean | `false` |
| name | Clave única (si no se pasa, el respaldo es el número de index) | string / number | — |
| expanded | Estado de expansión (controlado; la pulsación en la cabecera emite toggle para que quien lo usa lo reescriba) | boolean | `false` |
| index | Número de orden (sirve de clave de respaldo cuando no se pasa name) | number | `-1` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onToggle | Pulsación en la cabecera | `{ key }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del panel |
| title | Título de la cabecera (respaldo de la prop title) |
