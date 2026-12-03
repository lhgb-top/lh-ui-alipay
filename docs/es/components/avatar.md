# Avatar

Avatar: tres formas (imagen, icono y texto), con retroceso automático y
gradual ante fallos de carga.

> Diferencia en el dispositivo: las imágenes utilizan `<image mode>`; `fit`
> con `scale-down` no tiene un modo totalmente equivalente, por lo que se
> toma el más cercano semánticamente, aspectFit (la desviación está
> registrada).

<div class="sim-frame">
  <div style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__text">B</span></div>
    <div class="lh-avatar lh-avatar--medium lh-avatar--circle"><span class="lh-avatar__icon lh-iconfont lh-iconfont--user"></span></div>
    <div class="lh-avatar lh-avatar--large lh-avatar--square"><span class="lh-avatar__text">C</span></div>
    <div class="lh-avatar lh-avatar--small lh-avatar--circle"><span class="lh-avatar__text">A</span></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-space size="medium">
  <lh-avatar src="https://…/avatar.png" alt="Tinta china"></lh-avatar>
  <lh-avatar icon="user"></lh-avatar>
  <lh-avatar text="Tinta china"></lh-avatar>
</lh-space>
```

## Tamaño y forma

```xml
<lh-avatar text="Pequeño" size="small"></lh-avatar>
<lh-avatar text="Grande" size="large"></lh-avatar>
<lh-avatar text="Cuadrado" shape="square"></lh-avatar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| src | Dirección de la imagen; si está vacía, retrocede sucesivamente a icono y texto | string | — |
| alt | Texto alternativo ante el fallo de carga de la imagen; actúa también como nombre de accesibilidad | string | — |
| icon | Nombre del icono (se muestra cuando src está vacío o la carga falla) | string | — |
| text | Contenido del avatar de texto (se muestra el primer carácter) | string | — |
| shape | Forma (circle / square) | string | `circle` |
| size | Tamaño (mini / small / medium / large / x-large; la cadena vacía recurre a la configuración global) | string | Configuración global o `medium` |
| fit | Modo de recorte de la imagen (contain / cover / fill / none / scale-down) | string | `cover` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| onError | Fallo de carga de la imagen (el componente ya ha retrocedido a icono / texto) | — |
