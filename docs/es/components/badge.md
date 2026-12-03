# Insignia

Insignia que aparece en la esquina superior derecha del contenido: número,
punto o texto.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Mensajes</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Tope</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">Punto</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-badge value="12"><lh-button size="small">Mensajes</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">Tope</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">Punto</lh-button></lh-badge>
<lh-badge content="Nuevo"><lh-button size="small">Texto</lh-button></lh-badge>
```

## Color semántico y ocultación

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

Cuando el valor numérico es 0, la insignia se oculta por defecto; `show-zero`
la muestra; `hidden` la oculta incondicionalmente.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Color semántico (default / primary / success / warning / danger / info) | string | `danger` |
| value | Valor de la insignia (los números que superan max se muestran como `max+`; las cadenas se muestran tal cual) | string / number | `''` |
| size | Tamaño (small / large; la cadena vacía es el valor por defecto) | string | — |
| max | Valor máximo del contador | number | `99` |
| is-dot | Forma de punto | boolean | `false` |
| hidden | Oculta la insignia | boolean | `false` |
| show-zero | Si se muestra cuando el valor numérico es 0 | boolean | `false` |
| content | Texto personalizado (tiene prioridad sobre value) | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido marcado por la insignia |
